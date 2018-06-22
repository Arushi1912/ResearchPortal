import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate } from '@angular/router';

@Injectable()
export class AuthGuardTeacher implements CanActivate {

    constructor(private router: Router, private authService: AuthService) { }

    canActivate() {

        if ( this.authService.isLoggedIn() === 'no' ) {

            return true;

        }

        this.router.navigate(['/']);

        return false;

    }

}