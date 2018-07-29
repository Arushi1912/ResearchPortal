import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export interface IOffer {
	title: string;
	desc: string;
	active: boolean;

	// constructor(offerData) {
	// 	this.title = offerData.title;
	// 	this.description = offerData.description;
	// 	this.active = offerData.active;
	// }
}


@Injectable({
  providedIn: 'root'
})
export class OffersService {
	public offers: Observable<IOffer[] | null> = of(null);

  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) { 
   }
  fetchOffers(){
   // this.db.object('/offers').valueChanges().subscribe((offers: IOffer) => {
  	// 		//processing
  	// 		console.log(offers)
  	// 		this.offers = offers
  	// 		return this.offers
  	// })
  	return this.db.list<IOffer>('offers').valueChanges();
  }
  getBranches(){
  	return this.db.object('/branches').valueChanges()
  }
}
