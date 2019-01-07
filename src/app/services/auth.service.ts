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
  userType: Observable<UserType>;
  get loggedIn(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType !== UserType.Anonymous));
  }

  get student(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType === UserType.Student));
  }

  get teacher(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType === UserType.Teacher));
  }

  get redirectURL(): Observable<string> {
    return this.userType.pipe(map(userType => {
      if (userType === UserType.Student) {
        return 'student';
      } else if (userType === UserType.Teacher) {
        return 'teacher';
      } else {
        return 'home';
      }
    }));
  }

  get uid(): Observable<string | null> {
    return this.afAuth.authState.pipe(map(user => user ? user.uid : null));
  }

  constructor(private afAuth: AngularFireAuth, db: AngularFireDatabase, private router: Router) {
    this.userType = this.afAuth.authState.pipe(switchMap((user) => {
      if (user) {
        return db.object(`/users/${user.uid}/isStudent`).valueChanges()
                .pipe(map(student => student ? UserType.Student : UserType.Teacher));
      } else {
        return of(UserType.Anonymous);
      }
    }));
  }

  guardHelper(allow: Observable<boolean>, url: string): Observable<boolean> {
    return allow.pipe(map(isAllowed => {
      if (!isAllowed) {
        this.router.navigate(['login'], { queryParams: {redirectURL: url} });
      }
      return isAllowed;
    }));
  }

  logout(): void {
    this.afAuth.auth.signOut();
    this.router.navigate(['home']);
  }

  reAuthenticateAndChangePassword(password: string, new_password: string) {
    const auth = this.afAuth.auth;
    const user: any = auth.currentUser;
    auth.signInWithEmailAndPassword(user!.email, password).then((user) => {
      const use = this.afAuth.auth.currentUser;
      use!.updatePassword(new_password).then(() => {
      console.log('Password updated!');
      }).catch((error) => {
      console.log(error); });
      }).catch((error: any) => {
      console.log(error);
      alert('Password is wrong'); // custom error component
      });
   }

}
