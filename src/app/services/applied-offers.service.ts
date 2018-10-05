import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Router } from '@angular/router';
import { Observable, of, from, zip } from 'rxjs';
import { map, flatMap, toArray, take } from 'rxjs/operators';
import { AuthService } from 'src/app/services/auth.service';

export interface AO {
  title: string | null;
  status: string | null;
  name: string | null;
  _id: string | null;

}

export const DEFAULT_AO: AO = {
  title: '',
  status: '',
  name: '',
  _id: ''
};


@Injectable({
  providedIn: 'root'
})
export class AppliedOffersService {
  //public offers: Observable<AO[] | null> = of(null);
  appliedOffers: Observable<AO[]> = of([]); //{status:string, title:string}[]

  constructor(private db: AngularFireDatabase,  private auth: AuthService) {
  	console.log('hey!');
  }

  fetchOffers() {
  	const appliedOffers$ = this.auth.uid.pipe(flatMap(x => this.db.object(`/users/${x}/my_offers`).valueChanges()));
  	const offerUIDs$ = appliedOffers$.pipe(flatMap(y => from(Object.keys(y || {}))));
  	const n$ = appliedOffers$.pipe(map(y => Object.keys(y || {}).length));
    const profUID$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/teacherUID`).valueChanges()));
    profUID$.subscribe(x=> console.log(x));
    const profName$ = profUID$.pipe(flatMap(y => this.db.object(`/users/${y}/displayName`).valueChanges()));
    profName$.subscribe(x=> console.log(x));
  	const titleOffers$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/title`).valueChanges()));
    const statusOffers$ = this.auth.uid.pipe(flatMap(x => offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/status/students/${x}/status`).valueChanges()))));
    return n$.pipe(flatMap(n => zip(titleOffers$,statusOffers$, profName$, offerUIDs$).pipe(map(([title,status,name,offerUID]) => {
    	return { status: status as string, title: title as string, name: name as string, _id: offerUID };
    }),take(n), toArray())));

  }
}

     // const professorOffer$=offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/teacherUID/name`).valueChanges()));

  		// Object.keys(this.db.object(`/users/${x}/my_offers`).valueChanges().subscribe).forEach(offerID => {
  		// 	console.log(offerID);
  		// })
  		//uid of student
  		//uid/my_offers -- offer keys -- status of student

  	//});