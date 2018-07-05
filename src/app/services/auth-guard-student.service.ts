import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class AuthGuardStudent implements CanActivate, CanActivateChild {

    constructor(private router: Router, public authService: AuthService) { }
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        let url: string = state.url;
        let result = this.checkLogin(url);
        console.log('result is', result);
        return result;
    }
    checkLogin(url: string): boolean {
        console.log('inside check login..');
        var isStudent = localStorage.getItem('isStudent') === 'true'? true: false;
        if(isStudent) {
            return true;
        }   this.router.navigate(['home']);
            return false;
            
            
        }
    
    canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    console.log('checking child route access');
    return this.checkLogin(url);
  }


}