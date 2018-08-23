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
  User: Observable<any>;
  person: Observable<any>;
  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) {
  	this.User = afAuth.authState.subscribe((user) =>
      if(user) {
        this.person = user;
      }
    )
  }

  thFunc() {
  	return this.db.object(`/users/${this.person.uid}`).valueChanges();
  }
}
