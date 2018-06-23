import { Injectable } from '@angular/core';
import { Router } from "@angular/router";

import { AngularFireAuth } from 'angularfire2/auth';
import * as firebase from 'firebase/app';
import { Observable, of } from 'rxjs';
import { AngularFireDatabase } from 'angularfire2/database';

@Injectable()
export class AuthService {
  private user: Observable<firebase.User>;
  private userDetails: firebase.User = null;
  isStudent = null;

constructor(private _firebaseAuth: AngularFireAuth, private router: Router, private db: AngularFireDatabase) {
      this.user = _firebaseAuth.authState;

this.user.subscribe(
        (user) => {
          if (user) {
            this.userDetails = user;
            console.log(this.userDetails);
            // console.log(this.userDetails.uid);
            // var items = this.db.list('/users' + this.userDetails.uid).valueChanges();
            // console.log(items);
            const itemRef = db.object('/users');
            console.log(itemRef);
            itemRef.snapshotChanges().subscribe(action => {
              const theRef = action.payload.val();
              console.log(theRef[this.userDetails.uid].isStudent);
              this.isStudent = theRef[this.userDetails.uid].isStudent === true?'yes':'no';
              console.log(this.isStudent);
            })
          }
          else {
            this.userDetails = null;
          }
        }
      );
  }

isLoggedIn() {
  if (this.userDetails == null ) {
      return false;
    } else {
      return this.isStudent;
    }
  }
isStudentLoggedIn() {
  if(this.isStudent == 'yes'){
    return true;
  }
  else {
    return false;
  }
}

  logout() {
  console.log('trying to log out..')
  this.userDetails = null;
  this._firebaseAuth.auth.signOut()
  .then((res) => this.router.navigate(['/page']));
  }
  signInRegular(email, password) {
   const credential = firebase.auth.EmailAuthProvider.credential( email, password );
   return this._firebaseAuth.auth.signInWithEmailAndPassword(email, password);
  }
}
