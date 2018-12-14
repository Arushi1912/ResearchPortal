import { LoginActionTypes, LoginActions } from '../actions/login.actions';
import { createFormGroupState,
  FormGroupState,
  setValue,
  updateGroup,
  createFormStateReducerWithUpdate,
  validate} from 'ngrx-forms';

import { required, email } from 'ngrx-forms/validation';
import { AuthActions, AuthActionTypes } from '../actions/auth.actions';

export interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
  visible: boolean;
}

export const FORM_ID = '[Login] Form';

export const initialLoginFormState = createFormGroupState<LoginForm>(FORM_ID, {
  email: '',
  password: '',
  rememberMe: true,
  visible: false
});

const setVisibility =
  (v: boolean) => updateGroup<LoginForm>({ visible: setValue(v) });

const validationLoginFormGroupReducer = createFormStateReducerWithUpdate<LoginForm>(
  updateGroup<LoginForm>({
    email: validate(required, email),
    password: validate(required)
  })
);

export interface State {
  loginForm: FormGroupState<LoginForm>;
}

export const initialState: State = {
  loginForm: initialLoginFormState
};

export function reducer(state = initialState, action: LoginActions | AuthActions): State {
  const loginForm = validationLoginFormGroupReducer(state.loginForm, action);
  if (loginForm !== state.loginForm) {
    state = {...state, loginForm};
  }
  switch (action.type) {
    case LoginActionTypes.InvertVisibility: return {
      ...state, loginForm: setVisibility(!state.loginForm.controls.visible.value)(state.loginForm)
    };

    case AuthActionTypes.SignInFailure: return {
      ...state, loginForm: loginForm
    }

    default: return state;
  }
}
