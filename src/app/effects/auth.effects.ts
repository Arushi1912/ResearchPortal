import { Injectable } from '@angular/core';
import { Actions, Effect, ofType } from '@ngrx/effects';
import { AngularFireAuth } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { Action } from '@ngrx/store';
import { AuthActionTypes, SignIn, SignInSuccess, SignInFailure } from '../actions/auth.actions';


@Injectable()
export class AuthEffects {

  @Effect()
  signIn$: Observable<Action> = this.actions$.pipe(
    ofType<SignIn>(AuthActionTypes.SignIn),
    mergeMap(action => this.afAuth.auth.signInWithEmailAndPassword(
      action.payload.email, action.payload.password).then(
        data => new SignInSuccess(data)).catch(
          data => new SignInFailure(data))
    )
  )

  constructor(private afAuth: AngularFireAuth, private actions$: Actions) {}
}
