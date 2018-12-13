import { Action } from '@ngrx/store';
import { LoginActionTypes, LoginActions } from '../actions/login.actions';
import { AuthActions, AuthActionTypes } from '../actions/auth.actions';

export interface State {
  visibility: boolean
  remember: boolean
  emailInvalidReason: string
  passwordInvalidReason: string
}

export const initialState: State = {
  visibility: false,
  remember: true,
  emailInvalidReason: '',
  passwordInvalidReason: ''
};

export function reducer(state = initialState, action: LoginActions | AuthActions): State {
  switch (action.type) {
    case LoginActionTypes.VisibilityInvert: return {...state, visibility: !state.visibility};

    case LoginActionTypes.Persistence: return {...state, remember: action.payload.remember};

    case AuthActionTypes.SignInFailure: {
      switch(action.payload.code) {
        case 'auth/invalid-email': return {...state, emailInvalidReason: INVALID_EMAIL};
        case 'auth/user-disabled': return {...state, emailInvalidReason: USER_DISABLED};
        case 'auth/user-not-found': return {...state, emailInvalidReason: USER_NOT_FOUND};
        case 'auth/wrong-password': return {...state, passwordInvalidReason: WRONG_PASSWORD};
      }
    }

    default: return state;
  }
}

const INVALID_EMAIL = `That email address isn't correct`;
const USER_DISABLED = `Your account has been disabled.`;
const USER_NOT_FOUND = `That email address doesn't match an existing account`;
const WRONG_PASSWORD = `The email address and password you entered don't match`;
