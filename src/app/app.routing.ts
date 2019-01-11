import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppHomeComponent } from './pages/landingPage/HomeComponent/app.home.component';
import { AppAboutComponent } from './pages/landingPage/AboutComponent/app.about.component';
import { AppContactComponent } from './pages/landingPage/ContactComponent/app.contact.component';
import { NotFoundComponent } from './components/notFound/not-found.component';
import { StudentDashboardComponent } from './pages/Student/student-dashboard/student-dashboard.component';
import { StudentProfileComponent } from './pages/Student/student-profile/student-profile.component';
import { OffersComponent } from './pages/Student/offers/offers.component';
import { AppliedOffersComponent } from './pages/Student/applied-offers/applied-offers.component';
import { TeacherDashboardComponent } from './pages/Teacher/teacher-dashboard/teacher-dashboard.component';
import { TeacherProfileComponent } from './pages/Teacher/teacher-profile/teacher-profile.component';
import { EnrollOfferComponent } from './pages/Student/enroll-offer/enroll-offer.component';
import { UploadOffersComponent } from './pages/Teacher/upload-offers/upload-offers.component';
import { OfferStatusComponent } from './pages/Teacher/offer-status/offer-status.component';
import { LoginPageComponent } from './pages/Auth/login-page/login-page.component';
import { DetailOfferComponent } from './components/detail-offer/detail-offer.component';
import { StudentGuard } from './guards/student.guard';
import { TeacherGuard } from './guards/teacher.guard';
import { TeacherHeadGuard } from './guards/teacherhead.guard';

import { OfferStatusGuard } from './guards/offer-status.guard';
import { SidenavComponent } from './components/sidenav/sidenav.component';
import { ApproveOffersComponent } from './pages/Teacher/approve-offers/approve-offers.component';

const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full'},
    { path: 'home', component: AppHomeComponent},
    { path: 'about', component: AppAboutComponent },
    { path: 'contact', component: AppContactComponent },
    { path: 'student', canActivate: [StudentGuard], children: [
        { path: '', redirectTo: 'dashboard', pathMatch: 'full'},
        { path: 'dashboard', component: StudentDashboardComponent},
        { path: 'dashboard/:name', component: DetailOfferComponent},
        { path: 'profile', component: StudentProfileComponent},
        { path: 'offers', component: OffersComponent},
        { path: 'applied-offers', component: AppliedOffersComponent},
        { path: 'enroll', component: EnrollOfferComponent}
    ]},
    { path: 'teacher', canActivate: [TeacherGuard], children: [
        { path: '', redirectTo: 'dashboard', pathMatch: 'full'},
        { path: 'dashboard', component: TeacherDashboardComponent},
        { path: 'profile', component: TeacherProfileComponent },
        { path: 'offers', canActivate: [OfferStatusGuard], component: OfferStatusComponent },
        { path: 'upload', component: UploadOffersComponent},
        { path: 'approve-offers', canActivate: [TeacherHeadGuard], component: ApproveOffersComponent}
    ]},
    { path: 'login', component: LoginPageComponent },
    { path: '**', component: NotFoundComponent}


];

@NgModule({
    imports : [ RouterModule.forRoot(routes, {useHash: true})] ,
    exports : [ RouterModule ]
})

export class AppRouter { }
