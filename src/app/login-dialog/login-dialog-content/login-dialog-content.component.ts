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

  onClose(){
    console.log("hello")
  }
  openDialog(){
    let dialogRef = this.dialog.open(LoginDialogContentComponent, {
      width: '600px',
      data: 'This text is passed into the dialog'
    });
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
