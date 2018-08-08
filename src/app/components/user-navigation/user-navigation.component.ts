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
  img_url: string;
  constructor(private auth: AuthService, private router: Router, private afAuth: AngularFireAuth, private db: AngularFireDatabase) {
    this.loggedIn = auth.loggedIn;
    this.user = afAuth.authState;
    this.user.subscribe((user) => {
      if(user) {
        this.db.object(`/users/${user.uid}/photoURL`).valueChanges().subscribe((imgURL) => {
          if(imgURL) {
            this.img_url = imgURL;
          }
        });   
      }
      else {
        console.log('not logged in');
      }
    })
  }

  ngOnInit() {
  }

  dashboard() {
    this.auth.student.pipe(map(student => student ? 'student' : 'teacher')).subscribe(url => this.router.navigate([url]));
  }

}
