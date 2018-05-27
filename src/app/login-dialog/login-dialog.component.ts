import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material';
import { LoginDialogContentComponent } from './login-dialog-content/login-dialog-content.component';
@Component({
  selector: 'app-login-dialog',
  templateUrl: './login-dialog.component.html',
  styleUrls: ['./login-dialog.component.css']
})
export class LoginDialogComponent implements OnInit {

  constructor(public dialog: MatDialog) { }

  ngOnInit() {
  }
  openDialog(){
    let dialogRef = this.dialog.open(LoginDialogContentComponent, {
      width: '600px',
      data: 'This text is passed into the dialog'
    });
  }

}
