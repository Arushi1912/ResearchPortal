import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate, CanActivateChild } from '@angular/router';

@Injectable()
export class AuthGuardStudent implements CanActivate, CanActivateChild {

    constructor(private router: Router, private authService: AuthService) { }

    canActivate() {

        if ( this.authService.isStudentLoggedIn()) {
        	return true;
        }
        else {
        	this.router.navigate(['/']);
        	return false;
        }
    }
    canActivateChild() {
    console.log('checking child route access');
    return true;
  }


}