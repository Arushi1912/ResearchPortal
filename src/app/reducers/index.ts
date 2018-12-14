import {
  ActionReducer,
  ActionReducerMap,
  createSelector,
  MetaReducer
} from '@ngrx/store';
import { environment } from '../../environments/environment';

import * as LoginReducer from './login.reducer';

import { storeFreeze } from 'ngrx-store-freeze';

export interface State {
  login: LoginReducer.State;
}

export const reducers: ActionReducerMap<State> = {
  login: LoginReducer.reducer
};

export const selectLogin = (state: State) => state.login;
export const selectLoginForm = createSelector(
  selectLogin,
  (state: LoginReducer.State) => state.loginForm
);

export function logger(reducer: ActionReducer<State>): ActionReducer<State> {
  return function(state: State, action: any): State {
    console.log('state', state);
    console.log('action', action);

    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<State>[] =
  !environment.production ? [logger, storeFreeze] : [];
