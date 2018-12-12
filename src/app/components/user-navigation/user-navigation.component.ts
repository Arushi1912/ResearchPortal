import { Component, OnInit } from '@angular/core';
import { AuthService, UserType } from '../../services/auth.service';
import { StudentprofileService } from '../../services/studentprofile.service';
import { AngularFireAuth } from 'angularfire2/auth' ;
import { AngularFireDatabase } from 'angularfire2/database' ;
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { first, map } from 'rxjs/operators';

@Component({
  selector: 'app-user-navigation',
  templateUrl: './user-navigation.component.html',
  styleUrls: ['./user-navigation.component.css']
})
export class UserNavigationComponent implements OnInit {
  loggedIn: Observable<boolean>
  url: ""
  user_name: string;
  email: string;
  user: Observable<any>;
  constructor(private auth: AuthService, private router: Router, private afAuth: AngularFireAuth, private db: AngularFireDatabase, private Profile: StudentprofileService) {
    this.loggedIn = auth.loggedIn;
    this.user = afAuth.authState;
    this.url = "";
    this.user_name = "";
    this.email = "";
    this.fetchProfilePicture();
    this.user.subscribe((user) => {
      if(user) {
        console.log(user);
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
    this.auth.redirectURL.pipe(first()).subscribe(url => this.router.navigate([url]));
  }
  
  profile() {
    this.auth.student.pipe(map(student => student ? 'student' : 'teacher')).subscribe(url => this.router.navigate([url]));
  }

  fetchProfilePicture() {
    this.Profile.fetchProfilePic().subscribe(x=> { this.url=x });
  }
  
  get profilePic() {
    return this.Profile.fetchProfilePic();
  }

  ngOnInit() { }
}

