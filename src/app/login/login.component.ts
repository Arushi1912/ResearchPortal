import { Component, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { EventEmitter } from 'events';
import { Observable } from 'rxjs';
import { Store, select } from '@ngrx/store';
import { VisibilityInvert, Persistence } from '../actions/login.actions';
import { selectLoginVisibility, State, selectLoginEmailInvalidReason,
  selectLoginPasswordInvalidReason } from '../reducers';
import { SignIn } from '../actions/auth.actions';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  form: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  emailInvalidReason: Observable<string> = this.store.pipe(select(selectLoginEmailInvalidReason));

  passwordInvalidReason: Observable<string> = 
    this.store.pipe(select(selectLoginPasswordInvalidReason));

  visibility$: Observable<boolean> = this.store.pipe(select(selectLoginVisibility));
  @Output() forgot = new EventEmitter();

  invertVisibility() {
    this.store.dispatch(new VisibilityInvert());
  }

  setPersistence(remember: boolean) {
    this.store.dispatch(new Persistence({remember: remember}));
  }

  submit(value) {
    this.store.dispatch(new SignIn(value));
  }

  constructor(private store: Store<State>) { }

  ngOnInit() {
    this.emailInvalidReason.subscribe(
      reason => reason === '' ? null : this.form.get('email').setErrors({error: true}));
    this.passwordInvalidReason.subscribe(
      reason => reason === '' ? null : this.form.get('password').setErrors({error: true}));
  }

}
