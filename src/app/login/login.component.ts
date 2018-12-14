import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { FormGroupState } from 'ngrx-forms';
import { LoginForm } from '../reducers/login.reducer';
import { InvertVisibility } from '../actions/login.actions';
import { State, selectLoginForm } from '../reducers';
import { SignIn } from '../actions/auth.actions';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  formState$: Observable<FormGroupState<LoginForm>> = this.store.pipe(select(selectLoginForm));

  invertVisibility() {
    this.store.dispatch(new InvertVisibility());
  }

  submit() {
    this.store.dispatch(new SignIn());
  }

  constructor(private store: Store<State>) { }

  ngOnInit() { }

}
