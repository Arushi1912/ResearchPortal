import { Injectable } from '@angular/core';
import { AngularFireAuth  } from 'angularfire2/auth';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable, zip } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class StudentprofileService {
  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) {}

  fetchData(): Observable<ProfileData> {
    const uid$ = this.afAuth.authState.pipe(map(user => user!.uid));
    const displayName$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/displayName`).valueChanges()));
    const branch$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/branch`).valueChanges()));
    const year$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/year_of_study`).valueChanges()));

    return zip(displayName$, branch$,year$).pipe(map(
      ([displayName, branch, year]) => {return {name: displayName, branch: branch, year: year} as ProfileData;}));
  }

  fetchProfilePic(): Observable<any> {
     const uid$ = this.afAuth.authState.pipe(map(user => user!.uid));
     const profilePic$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/photoURL`).valueChanges()));
     return profilePic$
  }

  fetchSkills(): Observable<any> {
    const uid$ = this.afAuth.authState.pipe(map(user => user!.uid));
    const skills$ = uid$.pipe(switchMap(uid=> this.db.object(`/users/${uid}/skills`).valueChanges()));
    return skills$
  }

  updateProfilePic() {
    console.log('updating')
  }
}

export interface ProfileData {
  [key: string]: any;
}