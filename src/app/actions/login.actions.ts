import { Action } from '@ngrx/store';

export enum LoginActionTypes {
  LoadLogins = '[Login] Load Logins',
  VisibilityInvert = '[Login] Visibility Invert',
  Persistence = '[Login] Persistence'
}

export class LoadLogins implements Action {
  readonly type = LoginActionTypes.LoadLogins;
}

export class VisibilityInvert implements Action {
  readonly type = LoginActionTypes.VisibilityInvert;

  constructor() {}
}

export class Persistence implements Action {
  readonly type = LoginActionTypes.Persistence;

  constructor(public payload: {remember: boolean}) {}
}

export type LoginActions = LoadLogins | VisibilityInvert | Persistence;
