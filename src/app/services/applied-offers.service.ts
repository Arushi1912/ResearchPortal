import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Router } from '@angular/router';
import { Observable, of, from, zip } from 'rxjs';
import { map, flatMap, toArray, take } from 'rxjs/operators';
import { AuthService } from 'src/app/services/auth.service';

export interface AO {
  title: string;
  status: string;
  _id: string | null;

}

export const DEFAULT_AO: AO = {
  title: '',
  status: '',
  _id: ''
};


@Injectable({
  providedIn: 'root'
})
export class AppliedOffersService {
  //public offers: Observable<AO[] | null> = of(null);
  appliedOffers!: Observable<AO[]> //{status:string, title:string}[]

  constructor(private db: AngularFireDatabase,  private auth: AuthService) {
  	console.log('hey!');
  }
//Observable of an array
//P



  fetchOffers() {
  	console.log('hello')
    this.auth.uid.subscribe(x=> {
    	const appliedOffers$ = this.db.object(`/users/${x}/my_offers`).valueChanges();
    	const offerUIDs$ = appliedOffers$.pipe(flatMap(y => from(Object.keys(y))));
    	const n$ = appliedOffers$.pipe(map(y => Object.keys(y).length));
    	n$.subscribe(y => console.log(y));
    	const titleOffers$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/title`).valueChanges()));
      const statusOffers$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/status/students/${x}/status`).valueChanges()));
      this.appliedOffers = zip(titleOffers$,statusOffers$, offerUIDs$).pipe(map(([title,status,offerUID]) => {
      	return { status: status, title: title, _id: offerUID };
      }));
     });
      return this.appliedOffers;

  }
}

     // const professorOffer$=offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/teacherUID/name`).valueChanges()));

  		// Object.keys(this.db.object(`/users/${x}/my_offers`).valueChanges().subscribe).forEach(offerID => {
  		// 	console.log(offerID);
  		// })
  		//uid of student
  		//uid/my_offers -- offer keys -- status of student

  	//});