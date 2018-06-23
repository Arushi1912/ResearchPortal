import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable()
export class AuthGuardStudent implements CanActivate, CanActivateChild {

    constructor(private router: Router, public authService: AuthService) { }
    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise <boolean> {
        let url: string = state.url;
        let result = this.checkLogin(url);
        console.log('result is', result);
        return result;
    }
    checkLogin(url: string): boolean {
        console.log('inside check login..');
        var isStudent = localStorage.getItem('isStudent');
        if(isStudent) {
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