import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { AppHomeComponent } from './pages/landingPage/HomeComponent/app.home.component'
import { AppAboutComponent } from './pages/landingPage/AboutComponent/app.about.component';
import { AppContactComponent } from './pages/landingPage/ContactComponent/app.contact.component';
import { AppRouter } from './app.routing';


//firebase config and authentication
import { environment } from '../environments/environment';
import { AngularFireModule } from 'angularfire2';
import { AngularFireDatabaseModule } from 'angularfire2/database';
import { AngularFireAuthModule } from 'angularfire2/auth';
import { AuthService } from './services/auth.service';
//import { AuthGuard } from './services/auth-guard.service';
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


import { LoginDialogComponent } from './components/loginDialog/login-dialog.component';
import { LoginDialogContentComponent } from './components/loginDialog/login-dialog-content/login-dialog-content.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { StudentDashboardComponent } from './pages/Student/student-dashboard/student-dashboard.component';
import { StudentProfileComponent } from './pages/Student/student-profile/student-profile.component';
import { OffersComponent } from './pages/Student/offers/offers.component';
import { AppliedOffersComponent } from './pages/Student/applied-offers/applied-offers.component';
import { TeacherDashboardComponent } from './pages/Teacher/teacher-dashboard/teacher-dashboard.component';
import { TeacherProfileComponent } from './pages/Teacher/teacher-profile/teacher-profile.component';
import { UploadOffersComponent } from './pages/Teacher/upload-offers/upload-offers.component';
import { OfferStatusComponent } from './pages/Teacher/offer-status/offer-status.component';


@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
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
  providers: [AuthService,AuthGuardTeacher,AuthGuardStudent],
  bootstrap: [AppComponent],
  entryComponents:[
    AppHomeComponent,
    AppContactComponent,
    AppAboutComponent,
    LoginDialogComponent,
    LoginDialogContentComponent
  ]

})

export class AppModule { }
