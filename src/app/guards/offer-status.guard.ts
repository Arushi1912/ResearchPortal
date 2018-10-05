import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable, zip } from 'rxjs';
import { map } from 'rxjs/operators'; 
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class OfferStatusGuard implements CanActivate {

  constructor(private readonly authService: AuthService, private readonly db: AngularFireDatabase,
    private readonly router: Router) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    console.log('did guard');
    const owningUID$ = this.db.object(`/offers/${next.queryParams['uid']}/teacherUID`).valueChanges();
    return zip(this.authService.uid, owningUID$).pipe(map(([a, b]) => {
      if (a === b) {
        return true;
      } else {
        this.router.navigate(['notfound']);
        return false;
      }
    }));
  }
}
