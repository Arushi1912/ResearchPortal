import { Injectable } from '@angular/core';
import { AngularFireAuth  } from '@angular/fire/auth';
import { AngularFireDatabase } from '@angular/fire/database';
import { Observable, zip } from 'rxjs';
import { map, switchMap, pluck } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class TeacherprofileService {
  constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) {}

  fetchData(): Observable<ProfileData> {
    const uid$ = this.afAuth.authState.pipe(map(user => user ? user!.uid : null));
    const displayName$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/displayName`).valueChanges()));
    const branch$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/branch`).valueChanges()));

    return zip(displayName$, branch$).pipe(map(
      ([displayName, branch]) => ({name: displayName, branch : branch } as ProfileData)));
  }

  fetchProfilePic(): Observable<any> {
     const uid$ = this.afAuth.authState.pipe(map(user => user ? user!.uid : null));
     const profilePic$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/photoURL`).valueChanges()));
     return profilePic$;
  }

  fetchInterests(): Observable<any> {
    const uid$ = this.afAuth.authState.pipe(map(user => user ? user!.uid : null));
    const interests$ = uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/interests`).valueChanges()));
    return interests$;
  }

  fetchBranch(): Observable<string> {
    const uid$ = this.afAuth.authState.pipe(map(user => user ? user!.uid : null));
    return uid$.pipe(switchMap(uid => this.db.object(`/users/${uid}/branch`).valueChanges())) as Observable<string>;
  }

  updateProfilePic() {
    console.log('updating');
  }
}

export interface ProfileData {
  [key: string]: any;
}
