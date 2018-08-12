import { Injectable } from '@angular/core';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { AuthService } from 'src/app/services/auth.service';
import * as moment from 'moment';


@Injectable({
  providedIn: 'root'
})
export class TeacherDashboardDataService {

  dashboardData: Observable<TeacherDashboardOfferData[]>;

  constructor(db: AngularFireDatabase, auth: AuthService) {
    this.dashboardData = auth.uid.pipe(switchMap(uid => 
      db.list<any>('offers', ref => 
        ref.orderByChild('teacherUID').equalTo(uid))
      .snapshotChanges().pipe(map( offers =>
        offers.map( offer =>  {
            const offerData = offer.payload.val()!;
            return {title: offerData['title'],
                    fields: Object.keys(offerData['branch']).map(branchUID => db.object(`branches/${branchUID}/name`).valueChanges()),
                    positions: offerData['positions'],
                    applicants: Object.keys(offerData['status']['students'] || {}).length,
                    deadline: moment(offerData['status']['date'], 'LL'),
                    offerUID: offer.payload.key,
                    } as TeacherDashboardOfferData;
          })
        ))
      )
    );
  }
}

export interface TeacherDashboardOfferData {
  title: string;
  fields: Observable<string>[];
  positions: number;
  applicants: number;
  deadline: moment.Moment;
  offerUID: string;
}

export interface TeacherDashboardBranchData {
  [key: string]: any;
}
