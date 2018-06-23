import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppHomeComponent } from './LandingPage/HomeComponent/app.home.component';
import { AppAboutComponent } from './LandingPage/AboutComponent/app.about.component';
import { AppContactComponent } from './LandingPage/ContactComponent/app.contact.component';
import { PageComponent } from './page/page.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { StudentDashboardComponent } from './Student/student-dashboard/student-dashboard.component';
import { StudentProfileComponent } from './Student/student-profile/student-profile.component';
import { OffersComponent } from './Student/offers/offers.component';
import { AppliedOffersComponent } from './Student/applied-offers/applied-offers.component';
import { TeacherDashboardComponent } from './Teacher/teacher-dashboard/teacher-dashboard.component';
import { TeacherProfileComponent } from './Teacher/teacher-profile/teacher-profile.component';
import { UploadOffersComponent } from './Teacher/upload-offers/upload-offers.component';
import { OfferStatusComponent } from './Teacher/offer-status/offer-status.component';

// import { AuthGuard } from './services/auth-guard.service';
import { AuthGuardTeacher } from './services/auth-guard-teacher.service';
import { AuthGuardStudent } from './services/auth-guard-student.service';

const routes : Routes = [
    { path:'', redirectTo:'/home', pathMatch:'full'},
    { path:'home', component:AppHomeComponent},
    { path:'about', component:AppAboutComponent },
    { path:'contact', component:AppContactComponent },
    { path:'page', component: PageComponent},
    { path:'student', canActivate: [AuthGuardStudent], canActivateChild: [AuthGuardStudent], children: [
    	{ path:'', component:StudentDashboardComponent },
        { path:'profile', component:StudentProfileComponent},
        { path:'offers', component:OffersComponent},
        { path:'applied-offers', component:AppliedOffersComponent}
    ]},
    { path:'teacher', canActivate: [AuthGuardTeacher], canActivateChild: [AuthGuardTeacher], children: [
        { path:'', component:TeacherDashboardComponent},
        { path:'profile', component: TeacherProfileComponent },
        { path:'offers', component: OfferStatusComponent },
        { path:'upload', component: UploadOffersComponent}
    ]},
    { path:'**', component:NotFoundComponent}


];
//, {useHash: true} 
@NgModule({
    imports : [ RouterModule.forRoot( routes) ] ,
    exports : [ RouterModule ]
})

export class AppRouter{ }
