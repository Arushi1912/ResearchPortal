import { Action } from '@ngrx/store';
import { auth } from 'firebase';

export enum AuthActionTypes {
  LoadAuths = '[Auth] Load Auths',
  SignIn = '[Auth] Sign In',
  SignInSuccess = '[Auth] Sign In Success',
  SignInFailure = '[Auth] Sign In Failure'
}

export class LoadAuths implements Action {
  readonly type = AuthActionTypes.LoadAuths;
}

export class SignIn implements Action {
  readonly type = AuthActionTypes.SignIn;

  constructor(public payload: {email: string, password: string}) {}
}

export class SignInSuccess implements Action {
  readonly type = AuthActionTypes.SignInSuccess;

  constructor(public payload: auth.UserCredential) {}
}

export class SignInFailure implements Action {
  readonly type = AuthActionTypes.SignInFailure;

  constructor(public payload: auth.Error) {}
}

export type AuthActions = LoadAuths | SignIn | SignInSuccess | SignInFailure;
