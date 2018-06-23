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
   isStudent: boolean = false;
   isTeacher: boolean = false;
   redirectUrl: string;

constructor(private _firebaseAuth: AngularFireAuth, private router: Router, private db: AngularFireDatabase) {
      this.user = _firebaseAuth.authState;

this.user.subscribe(
        (user) => {
          if (user) {
            this.userDetails = user;
            const itemRef = this.db.object('/users');
            itemRef.snapshotChanges().subscribe(action => {
              const theRef = action.payload.val();
              var isStudent = theRef[this.userDetails.uid].isStudent;
         
              var isTeacher = !theRef[this.userDetails.uid].isStudent;
              localStorage.setItem('isStudent', isStudent);
             // localStorage.setItem('isTeacher', isTeacher);
              if(isStudent){
                this.isStudent = true;
                this.router.navigate(['/student'])
              }
              if(isStudent === false){
               // localStorage.setItem('isTeacher', isTeacher);
                this.router.navigate(['/teacher'])
              }
            })
          }
          else {
            this.userDetails = null;
            this.isStudent = null;

          }
        }
      );
  }

isLoggedIn() {
  if (this.userDetails == null ) {
      return false;
    } else {
      return true;
      // this.isStudent = true;
      // console.log('this is isStudent = ',this.isStudent);
      // if(this.redirectUrl) {
      //   console.log('redirect url is..',this.redirectUrl);
      //   this.router.navigate([this.redirectUrl]);
      //   this.redirectUrl = null;
      }
    
}

signInWithEmail(email,password) {
  console.log('email is',email)
    this.signInRegular(email,password).then((res) => {
           localStorage.clear();
           console.log('response..');
      })
      .catch((err) => console.log('there has been an error ' + err));
  }
  // setUserState(res){
  
  //         let user = res.user;
  //         this.userDetails = user;
  //         const itemRef = this.db.object('/users');
  //           itemRef.snapshotChanges().subscribe(action => {
  //             const theRef = action.payload.val();
  //             var isStudent = theRef[this.userDetails.uid].isStudent;
  //             localStorage.setItem('isStudent', isStudent);
  //             if(isStudent)
  //               this.router.navigate(['student']);
  //             localStorage.setItem('isTeacher',isStudent);
  //           })
 // }
  goToRoute() {
    var isStudent = localStorage.getItem('isStudent')
    var isTeacher = localStorage.getItem('isTeacher')
    if (isStudent) {
      this.router.navigate['student'];
    }
    if (isTeacher) {
      this.router.navigate['teacher'];
    }
  }
  logout(): void {
    localStorage.clear();
  console.log('trying to log out..')
  this.userDetails = null;
  this.isStudent = false;
  this.isTeacher = false;
  this._firebaseAuth.auth.signOut()
  .then((res) => this.router.navigate(['/home']));
  }
  signInRegular(email, password) {
   const credential = firebase.auth.EmailAuthProvider.credential( email, password );
   return this._firebaseAuth.auth.signInWithEmailAndPassword(email, password);
  }
}
