import { Component, OnInit } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: './app.home.component.html',
    styleUrls: ['./app.home.component.css']

})
export class AppHomeComponent implements OnInit {
  constructor(private authService: AuthService, private router: Router) {
  }


  ngOnInit() {
  }

}
