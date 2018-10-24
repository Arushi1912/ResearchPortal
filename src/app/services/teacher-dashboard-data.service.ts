import { Injectable } from '@angular/core';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable, from, zip, combineLatest } from 'rxjs';
import { switchMap, map, flatMap, scan, take, toArray } from 'rxjs/operators';
import { AuthService } from 'src/app/services/auth.service';
import * as moment from 'moment';


@Injectable({
  providedIn: 'root'
})
export class TeacherDashboardDataService {

  dashboardData: Observable<TeacherDashboardOfferData[]>;

  constructor(db: AngularFireDatabase, auth: AuthService) {
    const offersSnapshot$ = auth.uid.pipe(switchMap(
      uid => db.list<any>('offers', ref => ref.orderByChild('teacherUID').equalTo(uid)).snapshotChanges()));
    const n$ = offersSnapshot$.pipe(map(offers => offers.length));
    const keys$ = offersSnapshot$.pipe(switchMap(offers => from(offers.map(offer => offer.payload.key))));
    const offers$ = offersSnapshot$.pipe(switchMap(offers => from(offers.map(offer => offer.payload.val()))));
    const fieldUIDs$ = offers$.pipe(map(offer => Object.keys(offer['branch'])));
    const fieldNames$ = fieldUIDs$.pipe(flatMap(
      uids => combineLatest(uids.map(uid => db.object(`branches/${uid}/name`).valueChanges())) ));
    
    this.dashboardData =     n$.pipe(switchMap(
                                n => zip(keys$, offers$, fieldNames$).pipe(map(
                                ([key, offer, fields]) =>  {
                                  return {
                                    title: offer['title'],
                                    fields: fields,
                                    positions: offer['positions'],
                                    applicants: Object.keys(offer['status']['students'] || {}).length,
                                    deadline: moment(offer['status']['date'], 'LL'),
                                    offerUID: key        
                                  } as TeacherDashboardOfferData;
                                }),
                                take(n), toArray())));
  }
}

export interface TeacherDashboardOfferData {
  title: string;
  fields: string[];
  positions: number;
  applicants: number;
  deadline: moment.Moment;
  offerUID: string;
}
