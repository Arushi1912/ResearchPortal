import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { AngularFireAuth } from 'angularfire2/auth' ;
import { AngularFireDatabase } from 'angularfire2/database' ;
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-user-navigation',
  templateUrl: './user-navigation.component.html',
  styleUrls: ['./user-navigation.component.css']
})
export class UserNavigationComponent implements OnInit {
  loggedIn: Observable<boolean>;
  img_url: any;
  user_name: string;
  email: string;
  user: Observable<any>;
  constructor(private auth: AuthService, private router: Router, private afAuth: AngularFireAuth, private db: AngularFireDatabase) {
    this.loggedIn = auth.loggedIn;
    this.user = afAuth.authState;
    this.img_url = "";
    this.user_name = "";
    this.email = "";
    this.user.subscribe((user) => {
      if(user) {
        console.log(user);
        this.img_url = user.photoURL;
        this.user_name = user.displayName;
        this.email = user.email;  
      }
      else {
        console.log('not logged in');
      }
  // constructor(route: ActivatedRoute) {
  //    const id: Observable<string> = route.params.map(p => p.id);
  //    const url: Observable<string> = route.url.map(segments => segments.join(''));
  //    const user = route.data.map(d => d.user);
  //   }
   });
  }
 
  dashboard() {
    this.auth.student.pipe(map(student => student ? 'student' : 'teacher')).subscribe(url => this.router.navigate([url]));
  }

  ngOnInit() { }
}
  // profile() {
  //   this.auth.student.pipe(map(student => student ? 'student' : 'teacher')).subscribe(url => this.router.navigate([url]));
  // }