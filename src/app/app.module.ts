import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AppHomeComponent } from './HomeComponent/app.home.component'
import { AppAboutComponent } from './AboutComponent/app.about.component';
import { AppContactComponent } from './ContactComponent/app.contact.component';
import { AppRouter } from './app.routing';

import { PageComponent } from './page/page.component';
import {MatCardModule} from '@angular/material/card';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTabsModule} from '@angular/material/tabs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';



@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
    PageComponent,

  ],
  imports: [
    BrowserModule,
    AppRouter,
    MatCardModule,
    MatToolbarModule,
    MatTabsModule,
    MatIconModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  entryComponents:[
    PageComponent,
    AppHomeComponent,
    AppContactComponent,
    AppAboutComponent,
  ]

})

export class AppModule { }
