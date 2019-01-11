import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/database';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TeacherOfferDetailsService {

  constructor(private db: AngularFireDatabase) { }

  fetchDetails(uid: string): Observable<{status: string, uid: string}[]> {
    const snap$ = this.db.list<string>(`offers/${uid}/status/students`).snapshotChanges();
    return snap$.pipe(map( students => students.map(student => {
      return {uid: student.payload.key as string, status: student.payload.val() as string};
    }) ));
  }
}
