import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, from, zip } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { DetailedOfferService } from '../../../services/enroll-page.service';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../../services/offers.service';
import { AngularFireStorage, AngularFireStorageReference, AngularFireUploadTask } from 'angularfire2/storage';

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

  constructor(afStorage: AngularFireStorage, route: ActivatedRoute, offersService: OffersService) {
    const uid$ = route.queryParams.pipe( map(params => params['offer']) );
    const name$ = uid$.pipe( switchMap(uid => offersService.fetchOfferPDF(uid)) );
    this.pdfSrc = zip(uid$, name$).pipe(
      switchMap(zval => from(afStorage.ref(`offers/${zval[0]}/${zval[1]}`).getDownloadURL()) )
      );
    this.pdfSrc.subscribe(url => console.log(url) );
  }

  ngOnInit(): void {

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
}

