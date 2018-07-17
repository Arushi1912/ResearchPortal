import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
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

  constructor(private auth: AuthService, private router: Router) {
    this.loggedIn = auth.loggedIn;
  }

  ngOnInit() {
  }

  dashboard() {
    this.auth.student.pipe(map(student => student ? 'student' : 'teacher')).subscribe(url => this.router.navigate([url]));
  }

}
