import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { MenuComponent } from '../menu/menu.component';
import { MenuItemComponent } from '../menu/menu-item.component';
import { MenuService, MenuInternalService } from '../menu/menu.service';

import { HomeComponent } from './example-pages/home.component';
import { DashboardComponent } from './example-pages/dashboard.component';
import { SettingsComponent } from './example-pages/settings.component';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    RouterModule,
    MenuComponent,
    MenuItemComponent,
    HomeComponent,
    DashboardComponent,
    SettingsComponent,
  ],
  providers: [
    MenuService,
    MenuInternalService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
