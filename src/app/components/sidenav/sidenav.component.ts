import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

const STUDENT_ENTRIES = [
  {
    name: 'Departments',
    link: './student/profile',
    icon: 'view_list'
  },
  {
    name: 'Dashboard',
    link: './student/dashboard',
    icon: 'view_list'
  },
  {
    name: 'Applied Offers',
    link: './student/applied-offers',
    icon: 'view_list'
  },
  {
    name: 'Profile',
    link: './student/profile',
    icon: 'view_list'
  },
];

const TEACHER_ENTRIES = [
  {
    name: 'Applications due',
    link: './teacher/dashboard',
    icon: 'view_list'
  },
  {
    name: 'Upload Offer',
    link: './teacher/upload',
    icon: 'view_list'
  },
  {
    name: 'Profile',
    link: './teacher/profile',
    icon: 'view_list'
  }
];

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css']
})
export class SidenavComponent implements OnInit {
  loggedIn: Observable<boolean>;
  entry: any = of([{name: 'djklslkfjds', icon: 'jslfjlsdkjl'}]);
  constructor(private auth: AuthService, private router: Router) {
    this.loggedIn = auth.loggedIn;
}
  ngOnInit() {
    this.entry = this.auth.student.pipe(map(isStudent => isStudent ? STUDENT_ENTRIES : TEACHER_ENTRIES));
  }

}
