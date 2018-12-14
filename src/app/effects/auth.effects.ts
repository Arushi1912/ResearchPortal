import { Injectable } from '@angular/core';
import { Actions, Effect, ofType } from '@ngrx/effects';
import { AngularFireAuth } from '@angular/fire/auth';
import { Observable, from } from 'rxjs';
import { flatMap, startWith, switchMap, withLatestFrom } from 'rxjs/operators';
import { Action, Store, select } from '@ngrx/store';
import { AuthActionTypes, SignIn, SignInSuccess, SignInFailure } from '../actions/auth.actions';
import { State, selectLoginForm } from '../reducers';
import { StartAsyncValidationAction, ClearAsyncErrorAction, SetAsyncErrorAction } from 'ngrx-forms';


@Injectable()
export class AuthEffects {

  // @Effect()
  // signIn$: Observable<Action> = this.actions$.pipe(
  //   ofType<SignIn>(AuthActionTypes.SignIn),
  //   withLatestFrom(this.store.pipe(select(selectLoginForm))),
  //   switchMap(([_, loginForm]) =>
  //     from(this.afAuth.auth.signInWithEmailAndPassword(
  //       loginForm.value.email, loginForm.value.password
  //     ).then(
  //       userCredentials => from([
  //         new SignInSuccess(userCredentials),
  //         new ClearAsyncErrorAction(loginForm.controls.email.id, 'valid')
  //       ])
  //     ).catch(
  //       error => from([
  //         new SignInFailure(error),
  //         new SetAsyncErrorAction(loginForm.controls.email.id, 'valid', true)
  //       ])
  //     )
  //   )),
  //   flatMap(x => x)
  // );

  @Effect()
  signIn$: Observable<Action> = this.actions$.pipe(
    ofType<SignIn>(AuthActionTypes.SignIn),
    withLatestFrom(this.store.pipe(select(selectLoginForm))),
    switchMap(([_, loginForm]) =>
      from(this.afAuth.auth.signInWithEmailAndPassword(
        loginForm.value.email, loginForm.value.password
      ).then(
        userCredentials => from([
          new SignInSuccess(userCredentials),
          new ClearAsyncErrorAction(loginForm.controls.email.id, 'auth/invalid-email'),
          new ClearAsyncErrorAction(loginForm.controls.email.id, 'auth/user-disabled'),
          new ClearAsyncErrorAction(loginForm.controls.email.id, 'auth/user-not-found'),
          new ClearAsyncErrorAction(loginForm.controls.password.id, 'auth/wrong-password')
        ])
      ).catch(
        error => from([
          new SignInFailure(error),
          new SetAsyncErrorAction(
            loginForm.controls[error.code === 'auth/wrong-password' ? 'password' : 'email'].id,
            error.code, true
          )
        ])
      )
    ).pipe(
      flatMap(x => x),
      startWith(
        new StartAsyncValidationAction(loginForm.controls.email.id, 'auth/invalid-email'),
        new StartAsyncValidationAction(loginForm.controls.email.id, 'auth/user-disabled'),
        new StartAsyncValidationAction(loginForm.controls.email.id, 'auth/user-not-found'),
        new StartAsyncValidationAction(loginForm.controls.password.id, 'auth/wrong-password')
      )
    ))
  );

  constructor(private afAuth: AngularFireAuth, private actions$: Actions, private store: Store<State>) {}
}
