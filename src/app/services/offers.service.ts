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
  duration: string;
  prerequisites: string;
  _id: string | null;
  positions: number;
  branch: any;
}

export const DEFAULT_OFFER: IOffer = {
  title: '',
  desc: '',
  active: false,
  duration: '',
  prerequisites: '',
  _id: '',
  positions: 0,
  branch: {}
};

@Injectable({
  providedIn: 'root'
})
export class OffersService {
  public offers: Observable<IOffer[] | null> = of(null);

  constructor(private db: AngularFireDatabase) {
  }

  fetchOffers() {
   // this.db.object('/offers').valueChanges().subscribe((offers: IOffer) => {
    //    //processing
    //    console.log(offers)
    //    this.offers = offers
    //    return this.offers
    // })
    return this.db.list<IOffer>('offers').snapshotChanges();
  }
  getBranches() {
    return this.db.object('/branches').valueChanges();
  }

  fetchOfferPDF(uid: string): Observable<string | null> {
    return this.db.object(`offers/${uid}/pdf`).valueChanges() as Observable<string | null>;
  }
}
