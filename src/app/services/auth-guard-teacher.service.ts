import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot  } from '@angular/router';

@Injectable()
export class AuthGuardTeacher implements CanActivate, CanActivateChild {

    constructor(private router: Router, private authService: AuthService) { }
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
        let url: string = state.url;
        console.log('this is the url', url);
        return this.checkLogin(url);
    }
    checkLogin(url: string): boolean {
        console.log('inside check login..');
        var isTeacher = localStorage.getItem('isStudent') === 'false' ? true : false;
        if(isTeacher) {
            return true;
        }   
            this.authService.redirectUrl = url;
            this.router.navigate(['page'])
            return false;
        }
    
  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    console.log('checking child route access');
    return this.checkLogin(url);
  }


}