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
  user: Observable<any>;
  constructor(private auth: AuthService, private router: Router, private afAuth: AngularFireAuth, private db: AngularFireDatabase) {
    this.loggedIn = auth.loggedIn;
    this.user = afAuth.authState;
    this.img_url = "";
    this.user_name = "";
    this.user.subscribe((user) => {
      if(user) {
        console.log(user);
        this.img_url = user.photoURL;
        this.user_name = user.displayName;
           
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

// angular.module('MyApp', ['ngMaterial'])
//   .controller('AppCtrl', function($scope, $mdSidenav) {
//     $scope.toggleSidenav = buildToggler('app-side-left');

//     $scope.toggleMenu = function(elementId) {
//       $(elementId).toggleClass('hide selected');
//     };
//     $scope.isSectionSelected = function(elementId) {
//       return $(elementId).hasClass('selected');
//     };

//     $scope.isOpen = function(elementId) {
//       var open = true;
//       if ($(elementId).hasClass('hide')) {
//         open = false;
//       }
//       return open;
//     };

//     function buildToggler(componentId) {
//       return function() {
//         $mdSidenav(componentId)
//           .toggle();
//       }
//     }

//   });