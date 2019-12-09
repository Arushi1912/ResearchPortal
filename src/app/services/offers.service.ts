import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { Observable, of, zip } from 'rxjs';
import { map, flatMap, tap, first} from 'rxjs/operators';

export interface IOffer {
  title: string;
  desc: string;
  active: boolean;
  duration: string;
  prerequisites: string;
  _id: string | null;
  positions: number;
  branch: any;
  verified: boolean;
}

export const DEFAULT_OFFER: IOffer = {
  title: '',
  desc: '',
  active: false,
  duration: '',
  prerequisites: '',
  _id: '',
  positions: 0,
  branch: {},
  verified: false
};

@Injectable({
  providedIn: 'root'
})
export class OffersService {
  public offers: Observable<IOffer[] | null> = of(null);

  constructor(private auth: AuthService, private db: AngularFireDatabase) {
  }

  fetchOffers(department?: Observable<string>) {
    return department ?  this.fetchNVOffers(department as Observable<string>) : this.fetchVerifiedOffers();
  }

  fetchVerifiedOffers() {
    return this.db.list<IOffer>('offers', ref => ref.orderByChild('verified').equalTo(true)
    ).snapshotChanges();
  }

  getBranches() {
    return this.db.object('/branches').valueChanges();
  }

  fetchOfferPDF(uid: string): Observable<string | null> {
    return this.db.object(`offers/${uid}/pdf`).valueChanges() as Observable<string | null>;
  }

  fetchNVOffers(param$: Observable<string>) {
    console.log(param$);
   return param$.pipe(flatMap(param => this.db.list<IOffer>('offers', ref => ref.orderByChild(`branch/${param}`).equalTo(true)
    ).snapshotChanges().pipe(map(actions => actions.filter(action => !action.payload.val()!.verified)))), tap(x => console.log(x.map(y => y.payload.val()))));
}
  checkPreviouslyEnroll(OUID$: any) {
    console.log('in here')

    return zip(this.auth.uid,OUID$).pipe(flatMap(([SUID,OUID]) => 
      this.db.object(`users/${SUID}/my_offers/${OUID}`).valueChanges()
    ));

  }

}
