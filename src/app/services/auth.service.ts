import { Injectable } from '@angular/core';
import { Router } from "@angular/router";

import { AngularFireAuth } from 'angularfire2/auth';
import * as firebase from 'firebase/app';
import { Observable, of } from 'rxjs';
import { AngularFireDatabase } from 'angularfire2/database';

export enum UserType {
  Anonymous = 'Anonymous',
  Student = 'Student',
  Teacher = 'Teacher'
}

@Injectable()
export class AuthService {
  private user: Observable<firebase.User | null>;
  private userType: UserType = UserType.Anonymous;

constructor(private _firebaseAuth: AngularFireAuth, private router: Router, private db: AngularFireDatabase) {
  this.user = _firebaseAuth.authState;
  this.user.subscribe(
        (user) => {
          if (user) {
            const itemRef = this.db.object(`/users/${user.uid}`);
            itemRef.snapshotChanges().subscribe(action => {
              let userData = action.payload.val() as UserData;
              console.log(user.uid);
              this.userType = (userData.isStudent) ? UserType.Student : UserType.Teacher;
              this.router.navigate([routeTable(this.userType)]);
              localStorage.setItem('userType', this.userType);
            })
          }
          else {
            this.userType = UserType.Anonymous;
          }
        }
      );
  }

  isLoggedIn(): boolean {
    return this.userType != UserType.Anonymous
  }

  signInWithEmail(email: string, password: string): void {
    console.log('email is', email)
    this.signInRegular(email, password).then((res) => {
           localStorage.clear();
           console.log('response..');
      })
      .catch((err) => console.log('there has been an error ' + err));
  }

  goToRoute(): void {
    if (this.userType != UserType.Anonymous) {
      this.router.navigate([routeTable(this.userType)])
    }
  }

  logout(): void {
    localStorage.clear();
    console.log('trying to log out..')
    this.userType = UserType.Anonymous;
    this._firebaseAuth.auth.signOut().then((res) => this.router.navigate(['/home']));
  }

  signInRegular(email: string, password: string) {
   const credential = firebase.auth.EmailAuthProvider.credential( email, password );
   return this._firebaseAuth.auth.signInWithEmailAndPassword(email, password);
  }
}

export function localUserType(): UserType {
  return UserType[(localStorage.getItem('userType') || UserType.Anonymous) as keyof typeof UserType]
}

interface UserData {
  isStudent: boolean
  //TODO: TypeScript needs to know the shape of the the database
}

function routeTable(userType: UserType): string {
  if (userType == UserType.Teacher) {
    return '/teacher';
  } else if (userType == UserType.Student) {
    return '/student';
  }
  return '/home';
}