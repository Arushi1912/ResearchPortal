import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Router } from '@angular/router';
import { User } from 'firebase';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class StudentprofileService {
  person: Observable<User | null>;
  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) {
  	this.person = afAuth.authState;
  }

  //TODO: Type this
  thFunc() {
  	return this.person.pipe(switchMap(user => user ? this.db.object(`/users/${user.uid}`).valueChanges() : of({})));
  }
}
