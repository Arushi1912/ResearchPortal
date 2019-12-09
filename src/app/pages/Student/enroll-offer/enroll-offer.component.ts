import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, zip } from 'rxjs';
import { map, switchMap, finalize} from 'rxjs/operators';
import { AngularFireDatabase } from '@angular/fire/database';
import { AngularFireStorage } from '@angular/fire/storage';
import { OffersService } from '../../../services/offers.service';
import { AuthService } from '../../../services/auth.service';
import { MatSnackBar } from '@angular/material';

@Component({
  selector: 'app-enroll-offer',
  templateUrl: './enroll-offer.component.html',
  styleUrls: ['./enroll-offer.component.css']
})
export class EnrollOfferComponent implements OnInit {
  pdfSrc: Observable<string | null>;
  page = 1;
  totalPages = 100;
  isLoaded = false;
  pdf: File | null = null;
  uid$: Observable<string>;
  title$: Observable<string>;
  mode = 'determinate';
  uploadPercent?: Observable<number | undefined>;
  downloadURL?: Observable<string>;
  progressBarValue = '';
  setProgressBar = false;
  hasEnrolled = false;
  previouslyEnrolled: Observable<boolean>;
  constructor(public afStorage: AngularFireStorage,
              route: ActivatedRoute,
              offersService: OffersService,
              private authService: AuthService,
              private db: AngularFireDatabase,
              public snackBar: MatSnackBar) {
    this.uid$ = route.queryParams.pipe( map(params => params['offer']) );
    this.title$ = route.queryParams.pipe( map(params => params['offerName']));
    const name$ = this.uid$.pipe( switchMap(uid => offersService.fetchOfferPDF(uid)) );
    // this.pdfSrc = zip(this.uid$, name$).pipe(
    //   switchMap(zval => from(afStorage.ref(`offers/${zval[0]}/${zval[1]}`).getDownloadURL()) )
    //   );
    this.previouslyEnrolled = offersService.checkPreviouslyEnroll(this.uid$).pipe(map(x => x? true : false));
    console.log(this.previouslyEnrolled)
    
    this.pdfSrc = name$;
    this.pdfSrc.subscribe(url => console.log(url) );
  }

  ngOnInit(): void {

  }

  fileSelected(file: File) {
    this.pdf = file;
  }

  afterLoadComplete(pdfData: any): void {
    this.totalPages = pdfData.numPages;
    this.isLoaded = true;
  }

  nextPage(): void {
    this.page++;
  }

  prevPage(): void {
    this.page--;
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 2000,
    });
  }

  uploadDocuments(sUID: any, oUID: any) {
    if (this.pdf) {
      const path = `offers/${oUID}/students/${sUID}/${this.pdf.name}`;
      const ref = this.afStorage.ref(path);
      if (this.pdf) {
        const task = ref.put(this.pdf);
        this.uploadPercent = task.percentageChanges();
        task.snapshotChanges().pipe(
            finalize(() => {
              this.openSnackBar('Enrolled successfully!', 'Close');
              this.downloadURL = ref.getDownloadURL();
              this.updateDB(sUID, oUID, this.downloadURL);
              this.hasEnrolled = true;
            })
        ).subscribe();
        this.uploadPercent.subscribe((value) => {
          if (value) {
            this.progressBarValue = value.toFixed(2);
          }
        });
      }
    }
  }
  updateDB(sUID: string, oUID: string, dURL: Observable<string>) {
      dURL.subscribe(x => {
      const updates = {
        [`users/${sUID}/my_offers/${oUID}`]: 'pending' ,
        [`offers/${oUID}/status/students/${sUID}`]: { pdf: x, status: 'pending'}
        };
      this.db.object(`/`).update(updates);
      });
  }
  submit(): void {
    const confirm = window.confirm('Are you sure you want to enroll?');
    if (confirm) {
      this.setProgressBar = true;
      zip(this.authService.uid, this.uid$).subscribe(([sUID, oUID]) => {
         this.uploadDocuments(sUID, oUID);
        }
      );
    }
  }

}

// TODO: A student can't enroll to the same offer twice.

