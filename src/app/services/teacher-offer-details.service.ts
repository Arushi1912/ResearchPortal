import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AngularFireDatabase } from 'angularfire2/database';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TeacherOfferDetailsService {

  constructor(private db: AngularFireDatabase) { }

  fetchDetails(uid: string): Observable<{status: string, uid: string}[]> {
    const snap$ = this.db.list<string>(`offers/${uid}/status/students`).snapshotChanges();
    const uids$ = snap$.pipe(map( students => students.map(student => student.payload.key) ));
    const status$ = snap$.pipe(map( students => students.map(student => student.payload.val) ));
    return snap$.pipe(map( students => students.map(student => {
      return {uid: student.payload.key!, status: student.payload.val() as string};
    }) ));
  }
}
