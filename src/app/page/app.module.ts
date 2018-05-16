import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { AppHomeComponent } from './apphome.component';
import { AppAboutComponent } from './appabout.component';
import { AppContactComponent } from './appcontact.component';
import { AppRouter } from './app.routing';
import { PageComponent } from './page/page.component';
import {MatCardModule} from '@angular/material/card';
import {MatToolbarModule} from '@angular/material/toolbar';

@NgModule({
  declarations: [
    AppComponent,
    AppAboutComponent,
    AppContactComponent,
    AppHomeComponent,
    PageComponent
  ],
  imports: [
    BrowserModule,
    AppRouter,
    MatCardModule,
    MatToolbarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
