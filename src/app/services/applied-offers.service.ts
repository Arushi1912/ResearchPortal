import { Injectable } from '@angular/core';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable, of, from, zip, combineLatest } from 'rxjs';
import { map, flatMap, toArray, take } from 'rxjs/operators';
import { AuthService } from 'src/app/services/auth.service';

export interface AO {
  title: string | null;
  status: string | null;
  name: string | null;
  _id: string | null;
  preference: {
    rank: number | string;
  }

}

export const DEFAULT_AO: AO = {
  title: '',
  status: '',
  name: '',
  _id: '',
  preference: {
    rank: '-'
  }
};


@Injectable({
  providedIn: 'root'
})
export class AppliedOffersService {
  // public offers: Observable<AO[] | null> = of(null);
  appliedOffers: Observable<AO[]> = of([]); // {status:string, title:string}[]

  constructor(private db: AngularFireDatabase,  private auth: AuthService) {
  }

  fetchOffers() {
    const appliedOffers$ = this.auth.uid.pipe(flatMap(x => this.db.object(`/users/${x}/my_offers`).valueChanges()));
    const offerUIDs$ = appliedOffers$.pipe(flatMap(y => from(Object.keys(y || {}))));
    const n$ = appliedOffers$.pipe(map(y => Object.keys(y || {}).length));
    const profUID$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/teacherUID`).valueChanges()));
    const profName$ = profUID$.pipe(flatMap(y => this.db.object(`/users/${y}/displayName`).valueChanges()));
    const preferences$ = appliedOffers$.pipe(flatMap(y => from(Object.values(y || 0))));
    const titleOffers$ = offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/title`).valueChanges()));
    const statusOffers$ = combineLatest(offerUIDs$, this.auth.uid).pipe(
      flatMap(([y, x]) => this.db.object(`/offers/${y}/status/students/${x}/status`).valueChanges())
    );

    return n$.pipe(flatMap(
      n => zip(titleOffers$, statusOffers$, profName$, offerUIDs$, preferences$)
                .pipe(map(([title, status, name, offerUID, preference]) => {
                    return {
                      status: status as string,
                      title: title as string,
                      name: name as string,
                      _id: offerUID,
                      preference: preference
                    };
                }), take(n), toArray())));

  }
}

     // const professorOffer$=offerUIDs$.pipe(flatMap(y => this.db.object(`/offers/${y}/teacherUID/name`).valueChanges()));

      // Object.keys(this.db.object(`/users/${x}/my_offers`).valueChanges().subscribe).forEach(offerID => {
      // 	console.log(offerID);
      // })
      // uid of student
      // uid/my_offers -- offer keys -- status of student

    // });
