import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Router } from '@angular/router';
import { User } from 'firebase';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export enum UserType {
  Anonymous, Student, Teacher
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userType: Observable<UserType>;

  get loggedIn() {
    return this.userType.pipe(map(userType => userType !== UserType.Anonymous));
  }

  get student() {
    return this.userType.pipe(map(userType => userType === UserType.Student));
  }

  get teacher() {
    return this.userType.pipe(map(userType => userType === UserType.Teacher));
  }

  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase, private router: Router) {
    this.userType = this.afAuth.authState.pipe(switchMap((user) => {
      if (user) {
        return this.db.object(`/users/${user.uid}/isStudent`).valueChanges()
                .pipe(map(student => student ? UserType.Student : UserType.Teacher));
      } else {
        return of(UserType.Anonymous);
      }
    }));
  }

  guardHelper(allow: Observable<boolean>, url: string) {
    return allow.pipe(map(isAllowed => {
      if (!isAllowed) {
        this.router.navigate(['login'], { queryParams: {redirectURL: url} });
      }
      return isAllowed;
    }));
  }

  logout() {
    this.afAuth.auth.signOut();
    this.router.navigate(['']);
  }
}
