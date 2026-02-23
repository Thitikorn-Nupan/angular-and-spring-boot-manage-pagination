import {importProvidersFrom, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {MenubarComponent} from './components/menubar/menubar.component';
import {MenubarModule} from "primeng/menubar";
import {PaginationAComponent} from './components/pagination-a/pagination-a.component';
import {PaginationBComponent} from './components/pagination-b/pagination-b.component';
import {EmployeeIconPipe} from "./pipes/employee-icon.pipe";
import {TableModule} from "primeng/table";
import {PaginatorModule} from "primeng/paginator";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {PaginationCComponent} from './components/pagination-c/pagination-c.component';
import {PaginationComponent} from './intermediary/pagination/pagination.component';
import {HttpClientModule} from "@angular/common/http";
import { PaginationServiceApiComponent } from './components/pagination-service-api/pagination-service-api.component';

@NgModule({
  declarations: [
    AppComponent,
    MenubarComponent,
    PaginationAComponent,
    PaginationBComponent,
    EmployeeIconPipe,
    PaginationCComponent,
    PaginationComponent,
    PaginationServiceApiComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MenubarModule,
    TableModule,
    PaginatorModule,
    HttpClientModule // <-- Add this
  ],
  providers: [
    // for DialogModule & PSelect
    importProvidersFrom([BrowserAnimationsModule])
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
