import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, from, zip } from 'rxjs';
import { map, switchMap, finalize} from 'rxjs/operators';
import { AngularFireDatabase } from 'angularfire2/database';
import { AngularFireStorage, AngularFireStorageReference, AngularFireUploadTask } from 'angularfire2/storage';
import { DetailedOfferService } from '../../../services/enroll-page.service';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../../services/offers.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-enroll-offer',
  templateUrl: './enroll-offer.component.html',
  styleUrls: ['./enroll-offer.component.css']
})
export class EnrollOfferComponent implements OnInit {
  pdfSrc: Observable<string>;
  page = 1;
  totalPages = 100;
  isLoaded = false;
  pdf: File | null = null;
  uid$: Observable<string>;
  uploadPercent?: Observable<number | undefined>;
  downloadURL?: Observable<string>;

  constructor(public afStorage: AngularFireStorage, route: ActivatedRoute, offersService: OffersService, private authService: AuthService, private db: AngularFireDatabase) {
    this.uid$ = route.queryParams.pipe( map(params => params['offer']) );
    const name$ = this.uid$.pipe( switchMap(uid => offersService.fetchOfferPDF(uid)) );
    this.pdfSrc = zip(this.uid$, name$).pipe(
      switchMap(zval => from(afStorage.ref(`offers/${zval[0]}/${zval[1]}`).getDownloadURL()) )
      );
    this.pdfSrc.subscribe(url => console.log(url) );
  };

  ngOnInit(): void {

  };

  fileSelected(file: File) {
    this.pdf = file;
  };

  afterLoadComplete(pdfData: any): void {
    this.totalPages = pdfData.numPages;
    this.isLoaded = true;
  };

  nextPage(): void {
    this.page++;
  };

  prevPage(): void {
    this.page--
  };

  uploadDocuments(sUID: any,oUID: any) {
   let path = `offers/${oUID}/students/${sUID}/${this.pdf!.name}`;
   const ref = this.afStorage.ref(path);
     if(this.pdf) {
           const task = ref.put(this.pdf);
           this.uploadPercent = task.percentageChanges();
           task.snapshotChanges().pipe(
                finalize(() => { 
                  this.downloadURL = ref.getDownloadURL(); 
                  this.updateDB(sUID,oUID, this.downloadURL);
                })
            ).subscribe();

          // console.log(this.afStorage.ref(path).put(this.pdf).then((snapshot) => {
          //   let image = snapshot.downloadURL;
          //   console.log('image',image);
          // })
         //this.afStorage.ref(`offers/${oUID}/students/${sUID}/${this.pdf.name}`).put(this.pdf);
      }
  };

  updateDB(sUID: any,oUID: any,dURL: any) {

      let url= dURL.pipe(map(params => console.log(params)));
      let updates = {
        [`users/${sUID}/my_offers`]: { [oUID]: 'pending' },
        [`offers/${oUID}/status/students/${sUID}`]: { pdf: 'something', status: dURL}
      }
      this.db.object(`/`).update(updates);
  };

  submit(): void {
    let confirm = window.confirm("Are you sure you want to enroll?")
    if (confirm) {
      zip(this.authService.uid, this.uid$).subscribe(([sUID, oUID]) => {
         this.uploadDocuments(sUID,oUID);
        }
      )
    }
  };

}

//TODO: A student can't enroll to the same offer twice.

