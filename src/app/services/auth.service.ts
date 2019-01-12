import { Injectable, OnDestroy } from '@angular/core';
import { AngularFireAuth  } from '@angular/fire/auth';
import { AngularFireDatabase } from '@angular/fire/database';
import * as firebase from 'firebase/app';
import { Router } from '@angular/router';
import { Observable, of, BehaviorSubject, Subscription, zip, from, ReplaySubject } from 'rxjs';
import { map, switchMap, flatMap } from 'rxjs/operators';

export enum UserType {
  Anonymous, Student, Teacher, TeacherHead, Admin
}

@Injectable({
  providedIn: 'root'
})
export class AuthService implements OnDestroy {
  userType = new ReplaySubject<UserType>(1);
  subscription = new Subscription();
  uid = new BehaviorSubject<string | null>(null);

  get loggedIn(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType !== UserType.Anonymous));
  }

  get student(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType === UserType.Student));
  }

  get teacher(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType === UserType.Teacher));
  }
  
  get teacherhead(): Observable<boolean> {
    return this.userType.pipe(map(userType => userType === UserType.TeacherHead));
  }

  get redirectURL(): Observable<string> {
    return this.userType.pipe(map(userType => {
      if (userType === UserType.Student) {
        return 'student';
      } else if (userType === UserType.Teacher) {
        return 'teacher';
      } else if (userType === UserType.TeacherHead) {
        return 'teacherhead';
      }
      else {
        return 'home';
      }
    }));
  }

  constructor(private afAuth: AngularFireAuth, db: AngularFireDatabase, private router: Router) {
    this.subscription.add(afAuth.authState.pipe(switchMap((user) => {
      if (user) {
        return db.object(`/users/${user.uid}/role`).valueChanges()
                .pipe(map(role => { 
                  switch(role) {
                    case 'Student':     return UserType.Student
                    case 'Teacher':     return UserType.Teacher
                    case 'TeacherHead': return UserType.TeacherHead
                    case 'Admin':       return UserType.Admin
                    default:            return UserType.Anonymous
                  }
                 } ));
      } else {
        return of(UserType.Anonymous);
      }
    })).subscribe(userType => this.userType.next(userType)));

    this.subscription.add(this.afAuth.authState.subscribe(user => this.uid.next(user ? user.uid : null)));
  }

  guardHelper(url: string, ...allow: Observable<boolean>[]): Observable<boolean> {
    return zip(...allow).pipe(flatMap(isAllowed => {
      return isAllowed.some(Boolean) ? of(true) :  from(this.router.navigate(['login'], { queryParams: {redirectURL: url} }));

    }));
  }

  logout(): void {
    this.afAuth.auth.signOut();
    this.router.navigate(['home']);
  }

  reAuthenticateAndChangePassword(password: string, new_password: string) {
    const auth = this.afAuth.auth;
    const user = auth.currentUser as firebase.User;
    auth.signInWithEmailAndPassword(user.email as string, password).then((userCredential) => {
      (userCredential.user as firebase.User).updatePassword(new_password).then(() => {
        console.log('Password updated!');
      }).catch((error) => {
        console.log(error); });
      }).catch((error: any) => {
        console.log(error);
        alert('Password is wrong'); // custom error component
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  async signInWithEmailAndPassword(email: string, password: string, remember: boolean): Promise<firebase.auth.UserCredential> {
    await this.afAuth.auth.setPersistence(remember ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION);
    return await this.afAuth.auth.signInWithEmailAndPassword(email, password);
  }

}
