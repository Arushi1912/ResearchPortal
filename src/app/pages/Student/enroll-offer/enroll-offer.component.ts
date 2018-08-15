import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import { DetailedOfferService } from '../../../services/enroll-page.service';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../../services/offers.service';
import { AngularFireStorage, AngularFireStorageReference, AngularFireUploadTask } from 'angularfire2/storage';

@Component({
  selector: 'app-enroll-offer',
  templateUrl: './enroll-offer.component.html',
  styleUrls: ['./enroll-offer.component.css']
})
export class EnrollOfferComponent implements OnInit {
	offerID: string;
	pdfSRC: Observable<string>;
  ref: AngularFireStorageReference;
  task: AngularFireUploadTask;
  page: number = 1;
  totalPages: number;
  isLoaded: boolean = false;

  constructor(private router : Router,private afStorage: AngularFireStorage, route: ActivatedRoute, detail: DetailedOfferService, private Offers: OffersService) { 
  	this.offerID = route.queryParams._value.offer
  	this.fetchOfferDetails(this.offerID);
  	this.pdf="";
  	console.log(this.offerID);
  }

  ngOnInit(): void {
  	
  }

  private fetchOfferDetails(uid) {
  	
  	this.Offers.fetchOfferPDF(this.offerID).subscribe(offer => {
  		this.ref = this.afStorage.ref(`offers/${uid}/${offer['pdf']}`);
  		this.task = this.ref.getDownloadURL();
  		this.pdfSRC = this.task;
  		this.task.subscribe(pdf => {console.log(pdf)});
  	} 
  }
 afterLoadComplete(pdfData: any) {
    this.totalPages = pdfData.numPages;
    this.isLoaded = true;
  }

  nextPage() {
    this.page++;
  }

  prevPage() {
    this.page--;
  }
}

