import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css']
})
export class SidenavComponent implements OnInit {
  loggedIn: Observable<boolean>;
  constructor(private auth: AuthService, private router: Router) {
    this.loggedIn = auth.loggedIn; 
  }
   entry = [
    {
      name: 'Departments',
      link: './department',
      icon: 'view_list'
    },
    {
      name:'Components',
      link: './component',
      icon: 'view_list'
    },
    {
      name:'Utilities',
      link: './utility',
      icon: 'view_list'
    },
    {
      name:'IEEE-SBM',
      link: './IEEE-SBM',
      icon: 'view_list'
    },
    {
      name:'Support',
      link: './Support',
      icon: 'view_list'
    },
  ]
  ngOnInit() {
  }

}
