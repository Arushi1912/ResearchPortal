import { Action } from '@ngrx/store';

export enum LoginActionTypes {
  LoadLogins = '[Login] Load Logins',
  InvertVisibility = '[Login] Visibility Invert',
}

export class LoadLogins implements Action {
  readonly type = LoginActionTypes.LoadLogins;
}

export class InvertVisibility implements Action {
  readonly type = LoginActionTypes.InvertVisibility;

  constructor() {}
}

export type LoginActions = LoadLogins | InvertVisibility;
