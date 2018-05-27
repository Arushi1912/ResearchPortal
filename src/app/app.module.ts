import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { AppHomeComponent } from './HomeComponent/app.home.component'
import { AppAboutComponent } from './AboutComponent/app.about.component';
import { AppContactComponent } from './ContactComponent/app.contact.component';
import { AppRouter } from './app.routing';



import { environment } from '../environments/environment';
import { AngularFireModule } from 'angularfire2';
import { AngularFireDatabaseModule } from 'angularfire2/database';
import { AngularFireAuthModule } from 'angularfire2/auth';
import { AuthService } from './services/auth.service';
import { AuthGuard } from './services/auth-guard.service';
import { FormsModule } from '@angular/forms';

import { PageComponent } from './page/page.component';
import {MatCardModule} from '@angular/material/card';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTabsModule} from '@angular/material/tabs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import { LoginDialogComponent } from './login-dialog/login-dialog.component';
import { LoginDialogContentComponent } from './login-dialog/login-dialog-content/login-dialog-content.component';


@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
    PageComponent,
    LoginDialogComponent,
    LoginDialogContentComponent,

  ],
  imports: [
    BrowserModule,
    AppRouter,
    FormsModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatToolbarModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    AngularFireModule.initializeApp(environment.firebase, 'angular-auth-firebase'),
     AngularFireDatabaseModule,
     AngularFireAuthModule
  ],
  providers: [AuthService,AuthGuard],
  bootstrap: [AppComponent],
  entryComponents:[
    PageComponent,
    AppHomeComponent,
    AppContactComponent,
    AppAboutComponent,
    LoginDialogComponent,
    LoginDialogContentComponent
  ]

})

export class AppModule { }
