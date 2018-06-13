import { Component, OnInit } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: './app.home.component.html',
    styleUrls: ['./app.home.component.css']

})
export class AppHomeComponent implements OnInit {
  user = {
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) {
  }


    signInWithEmail() {

      this.authService.signInRegular(this.user.email, this.user.password)
        .then((res) => {
          console.log('there is a response',res);
          this.router.navigate(['page']);
        })
        .catch((err) => console.log('there has been an error ' + err));
    }



  ngOnInit() {
  }

}
