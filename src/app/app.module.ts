import '../polyfills.ts';

import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';

import { AppRouter } from './app.routing';

// dragula
import { DragulaModule } from 'ng2-dragula';

// firebase config and authentication
import { environment } from '../environments/environment';
import { AngularFireModule } from 'angularfire2';
import { AngularFireDatabaseModule } from 'angularfire2/database';
import { AngularFireAuthModule } from 'angularfire2/auth';
import { AngularFireStorageModule } from 'angularfire2/storage';
import { FormsModule, FormControl, ReactiveFormsModule } from '@angular/forms';

// material components
import {MatMenuModule} from '@angular/material/menu';
import {MatCardModule} from '@angular/material/card';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTabsModule} from '@angular/material/tabs';
import {MatIconModule} from '@angular/material/icon';

import {MatButtonModule} from '@angular/material/button';
import {MatStepperModule} from '@angular/material/stepper';
import {MatDialogModule} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatDividerModule} from '@angular/material/divider';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatTableModule} from '@angular/material/table';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatChipsModule} from '@angular/material/chips';

import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatBadgeModule} from '@angular/material/badge';
import {MatSortModule} from '@angular/material/sort';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatMomentDateModule} from '@angular/material-moment-adapter';
import {MatAutocompleteModule} from '@angular/material';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatTooltipModule} from '@angular/material/tooltip';


// npm
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NotFoundComponent } from './components/notFound/not-found.component';
import { DetailOfferComponent } from './components/detail-offer/detail-offer.component';
import { EnrollOfferComponent } from './pages/Student/enroll-offer/enroll-offer.component';
import { StudentDashboardComponent } from './pages/Student/student-dashboard/student-dashboard.component';
import { StudentProfileComponent } from './pages/Student/student-profile/student-profile.component';
import { OffersComponent } from './pages/Student/offers/offers.component';
import { AppliedOffersComponent } from './pages/Student/applied-offers/applied-offers.component';
import { TeacherDashboardComponent } from './pages/Teacher/teacher-dashboard/teacher-dashboard.component';
import { TeacherProfileComponent } from './pages/Teacher/teacher-profile/teacher-profile.component';
import { UploadOffersComponent } from './pages/Teacher/upload-offers/upload-offers.component';
import { OfferStatusComponent } from './pages/Teacher/offer-status/offer-status.component';
import { LoginPageComponent } from './pages/Auth/login-page/login-page.component';
import { UserNavigationComponent } from './components/user-navigation/user-navigation.component';
import { DatatableComponent } from './components/datatable/datatable.component';
import { AppHomeComponent } from './pages/landingPage/HomeComponent/app.home.component';
import { AppAboutComponent } from './pages/landingPage/AboutComponent/app.about.component';
import { AppContactComponent } from './pages/landingPage/ContactComponent/app.contact.component';
// services
import { OffersService } from './services/offers.service';
import { NavService } from './services/nav.service';

import { SidenavComponent } from './components/sidenav/sidenav.component';

import { FileUploadComponent } from './components/file-upload/file-upload.component';
import { PasswordContainerComponent } from './components/password-container/password-container.component';
import { MenuListItemComponent } from './components/sidenav/menu-list-item/menu-list-item.component';
import { ApproveOffersComponent } from './pages/Teacher/approve-offers/approve-offers.component';



@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
    NotFoundComponent,
    StudentDashboardComponent,
    StudentProfileComponent,
    OffersComponent,
    AppliedOffersComponent,
    TeacherDashboardComponent,
    TeacherProfileComponent,
    UploadOffersComponent,
    OfferStatusComponent,
    LoginPageComponent,
    UserNavigationComponent,
    DatatableComponent,
    DetailOfferComponent,
    EnrollOfferComponent,
    SidenavComponent,
    FileUploadComponent,
    PasswordContainerComponent,
    MenuListItemComponent,
    ApproveOffersComponent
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
    MatDividerModule,
    MatButtonModule,
    MatDialogModule,
    MatInputModule,
    MatTableModule,
    MatPaginatorModule,
    MatStepperModule,
    MatSnackBarModule,
    MatSortModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatCheckboxModule,
    MatTableModule,
    MatExpansionModule,
    MatChipsModule,
    MatCheckboxModule,
    MatSidenavModule,
    MatBadgeModule,
    MatListModule,
    MatSelectModule,
    MatDatepickerModule,
    MatGridListModule,
    MatMomentDateModule,
    MatChipsModule,
    MatAutocompleteModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatListModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    AngularFireModule.initializeApp(environment.firebase, 'angular-auth-firebase'),
    AngularFireDatabaseModule,
    AngularFireAuthModule,
    AngularFireStorageModule,
    PdfViewerModule,
    DragulaModule.forRoot()
  ],
  providers: [OffersService, NavService],
  exports: [MatMomentDateModule],
  bootstrap: [AppComponent],
  entryComponents: [
    AppHomeComponent,
    AppContactComponent,
    AppAboutComponent,
  ]

})

export class AppModule { }
