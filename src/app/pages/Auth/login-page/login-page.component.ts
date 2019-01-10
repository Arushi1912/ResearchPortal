import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/auth';
import { FormControl, Validators } from '@angular/forms';
import * as firebase from 'firebase/app';
import 'firebase/auth';
import { AuthService } from '../../../services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, switchMap, first } from 'rxjs/operators';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})

export class LoginPageComponent implements OnInit {
  hide = true;
  emailControl = new FormControl('', [Validators.required, Validators.email]);
  passwordControl = new FormControl('', [Validators.required]);
  redirectURL: Observable<string | null>;
  showLogin = true;
  resetEmail: string | null = null;

  constructor(private afAuth: AngularFireAuth,
              private authService: AuthService,
              private router: Router,
              route: ActivatedRoute) {
    this.redirectURL = route.queryParams.pipe(map(queryParams => queryParams['redirectURL']));
  }

  ngOnInit() {
  }

  login(email: string, password: string, remember: boolean): void {
    if (this.emailControl.valid && this.passwordControl.valid) {

        this.afAuth.auth.setPersistence(remember ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION).then(_ => {

        this.afAuth.auth.signInWithEmailAndPassword(email, password)
          .then(() =>  this.redirectURL
            .pipe(switchMap(url => url ? of(url) : this.authService.redirectURL), first())
            .subscribe(url => this.router.navigate([url]))
          )
          .catch((error: firebase.FirebaseError) => {

            if (error.code === 'auth/wrong-password') {
                this.passwordControl.setErrors({wrongPassword: true});
            } else if (error.code === 'auth/user-not-found') {
                this.emailControl.setErrors({userNotFound: true});
            } else if (error.code === 'auth/user-disabled') {
                this.emailControl.setErrors({userDisabled: true});
            } else {
                console.log(`Unknown error ${error.code}: ${error.message}`);
            }

          });

        });
    } else {
      this.emailControl.markAsTouched();
      this.passwordControl.markAsTouched();
    }
  }

  passwordInvalidReason() {
    if (this.passwordControl.hasError('required')) {
        return 'Enter your password to continue';
    }
    return `The email address and password you entered don't match`;
  }

  emailInvalidReason() {
    if (this.emailControl.hasError('required')) {
        return 'Enter your email to continue';
    } else if (this.emailControl.hasError('email')) {
        return `That email address isn't correct`;
    } else if (this.emailControl.hasError('userNotFound')) {
        return `That email address doesn't match an existing account`;
    }
    return `Your account has been disabled`;
  }

  resetPassword(email: string) {
    if (this.emailControl.valid) {
      this.afAuth.auth.sendPasswordResetEmail(email)
      .catch(error => console.log(`Error ${error.code}: ${error.message}`))
      .then(_ => this.resetEmail = email);
    } else {
      this.emailControl.markAsTouched();
    }
  }

  home() {
    this.router.navigate(['home']);
  }


}
