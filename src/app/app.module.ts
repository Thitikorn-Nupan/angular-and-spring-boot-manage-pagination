import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {Menubar1Component} from './components/menubar-1/menubar-1.component';
import {Menubar2Component} from './components/menubar-2/menubar-2.component';
import {Menubar3Component} from './components/menubar-3/menubar-3.component';
import {PaginationAComponent} from './components/pagination-a/pagination-a.component';
import {PaginationBComponent} from './components/pagination-b/pagination-b.component';
import {PaginationServiceApiComponent} from './components/pagination-service-api/pagination-service-api.component';
import {EmployeeIconPipe} from "./pipes/employee-icon.pipe";
import {PaginationComponent} from './intermediary/pagination/pagination.component';
import {HttpClientModule} from "@angular/common/http";

@NgModule({
  declarations: [
    AppComponent,
    Menubar1Component,
    Menubar2Component,
    Menubar3Component,
    PaginationAComponent,
    PaginationBComponent,
    PaginationServiceApiComponent,
    EmployeeIconPipe,
    PaginationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule // <-- Add this
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
