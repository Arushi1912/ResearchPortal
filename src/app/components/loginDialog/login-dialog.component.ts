import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material';
import { LoginDialogContentComponent } from './login-dialog-content/login-dialog-content.component';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login-dialog',
  templateUrl: './login-dialog.component.html',
  styleUrls: ['./login-dialog.component.css']
})
export class LoginDialogComponent implements OnInit {

  constructor(public dialog: MatDialog,public authService: AuthService) { }

  ngOnInit() {
  }
  openDialog(){
    const dialogConfig = new MatDialogConfig();
     dialogConfig.closeOnNavigation = true;
     dialogConfig.autoFocus = true;
     dialogConfig.hasBackdrop = true;
     console.log('opened dialog')
    let dialogRef = this.dialog.open(LoginDialogContentComponent, dialogConfig);
  }

}
