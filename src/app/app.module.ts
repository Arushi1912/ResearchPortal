import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { AppHomeComponent } from './LandingPage/HomeComponent/app.home.component'
import { AppAboutComponent } from './LandingPage/AboutComponent/app.about.component';
import { AppContactComponent } from './LandingPage/ContactComponent/app.contact.component';
import { PageComponent } from './page/page.component';
import { AppRouter } from './app.routing';


//firebase config and authentication
import { environment } from '../environments/environment';
import { AngularFireModule } from 'angularfire2';
import { AngularFireDatabaseModule } from 'angularfire2/database';
import { AngularFireAuthModule } from 'angularfire2/auth';
import { AuthService } from './services/auth.service';
import { AuthGuard } from './services/auth-guard.service';
import { AuthGuardTeacher } from './services/auth-guard-teacher.service';
import { AuthGuardStudent } from './services/auth-guard-student.service';
import { FormsModule } from '@angular/forms';
//material components
import {MatMenuModule} from '@angular/material/menu';
import {MatCardModule} from '@angular/material/card';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTabsModule} from '@angular/material/tabs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';


import { LoginDialogComponent } from './login-dialog/login-dialog.component';
import { LoginDialogContentComponent } from './login-dialog/login-dialog-content/login-dialog-content.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { StudentDashboardComponent } from './Student/student-dashboard/student-dashboard.component';
import { StudentProfileComponent } from './Student/student-profile/student-profile.component';
import { OffersComponent } from './Student/offers/offers.component';
import { AppliedOffersComponent } from './Student/applied-offers/applied-offers.component';
import { TeacherDashboardComponent } from './Teacher/teacher-dashboard/teacher-dashboard.component';
import { TeacherProfileComponent } from './Teacher/teacher-profile/teacher-profile.component';
import { UploadOffersComponent } from './Teacher/upload-offers/upload-offers.component';
import { OfferStatusComponent } from './Teacher/offer-status/offer-status.component';


@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
    PageComponent,
    LoginDialogComponent,
    LoginDialogContentComponent,
    NotFoundComponent,
    StudentDashboardComponent,
    StudentProfileComponent,
    OffersComponent,
    AppliedOffersComponent,
    TeacherDashboardComponent,
    TeacherProfileComponent,
    UploadOffersComponent,
    OfferStatusComponent

  ],
  imports: [
    BrowserModule,
    AppRouter,
    FormsModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatToolbarModule,
    MatTabsModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    AngularFireModule.initializeApp(environment.firebase, 'angular-auth-firebase'),
     AngularFireDatabaseModule,
     AngularFireAuthModule
  ],
  providers: [AuthService,AuthGuard,AuthGuardTeacher,AuthGuardStudent],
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
