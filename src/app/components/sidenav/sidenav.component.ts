import {Component, ViewChild, ElementRef, ViewEncapsulation, AfterViewInit, OnInit} from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { NavItem } from './menu-list-item/nav-item';
import { NavService } from '../../services/nav.service';

const STUDENT_ENTRIES = [
    {
      displayName: 'Departments',
      iconName: 'recent_actors',
      route: 'student/dashboard',
      children: [
        {
          displayName: 'All',
          iconName: 'group',
          route: 'student/dashboard'
        },
        {
          displayName: 'CSE',
          iconName: 'group',
          route: 'student/dashboard',
          queryParams: {branch: 'cse'}
        },
        {
          displayName: 'EEE',
          iconName: 'speaker_notes',
          route: 'student/dashboard',
          queryParams: {branch: 'eee'}
        },
        {
          displayName: 'MECH',
          iconName: 'feedback',
          route: 'student/dashboard',
          queryParams: {branch: 'mech'}
        }
      ]
    },
    {
      displayName: 'Profile',
      iconName: 'person',
      route: 'student/profile'
    },
    {
      displayName: 'Applied Offers',
      iconName: 'speaker_notes',
      route: 'student/applied-offers'
    },

  ];

const TEACHER_ENTRIES = [
  {
    displayName: 'Applications Due',
    iconName: 'person',
    route: 'teacher/dashboard'
  },
  {
    displayName: 'Upload Offer',
    iconName: 'person',
    route: 'teacher/upload'
  },
  {
    displayName: 'Profile',
    iconName: 'person',
    route: 'teacher/profile'
    },
];

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidenavComponent  implements OnInit, AfterViewInit {
  @ViewChild('appDrawer') appDrawer!: ElementRef;
  loggedIn: Observable<boolean>;
  navItems!: Observable<NavItem[]>;

  constructor(private auth: AuthService, private router: Router, public navService: NavService) {
    this.loggedIn = auth.loggedIn;
  }

  ngOnInit() {
    this.navItems = this.auth.student.pipe(map(isStudent => isStudent ? STUDENT_ENTRIES : TEACHER_ENTRIES));
  }

  ngAfterViewInit() {

  }

  get open() {
    return this.navService.statusNav();
  }

  get isMobile() {
    return this.navService.isMobile();
  }

  toggle() {
    this.navService.toggle();
  }

}
