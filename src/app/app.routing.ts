import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppHomeComponent } from './HomeComponent/app.home.component';
import { AppAboutComponent } from './AboutComponent/app.about.component';
import { AppContactComponent } from './ContactComponent/app.contact.component';
import { PageComponent } from './page/page.component';

import { AuthGuard } from './services/auth-guard.service';

const routes : Routes = [
    { path:'', redirectTo:'/home', pathMatch:'full'},
    { path:'home', component:AppHomeComponent},
    { path:'about', component:AppAboutComponent },
    { path:'contact', component:AppContactComponent },
    { path:'page', canActivate: [AuthGuard],component: PageComponent},



];

@NgModule({
    imports : [ RouterModule.forRoot( routes ) ] ,
    exports : [ RouterModule ]
})

export class AppRouter{ }
