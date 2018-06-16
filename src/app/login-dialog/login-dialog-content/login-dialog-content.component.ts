import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login-dialog-content',
  templateUrl: './login-dialog-content.component.html',
  styleUrls: ['./login-dialog-content.component.css']
})
export class LoginDialogContentComponent implements OnInit {
  user = {
    email: '',
    password: ''
  };
  constructor(private authService: AuthService, private router: Router,public dialog: MatDialog) { }
  closeDialog(){
   this.dialog.closeAll()
  }
  signInWithEmail() {

    this.authService.signInRegular(this.user.email, this.user.password)
      .then((res) => {
        console.log('there is a response',res);
        this.closeDialog()
        this.router.navigate(['student']);
      })
      .catch((err) => console.log('there has been an error ' + err));
  }
  ngOnInit() {
  }

}
