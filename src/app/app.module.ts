import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenubarComponent } from './components/menubar/menubar.component';
import { EmployeeIconPipe } from './pipes/employee-icon.pipe';
import { PaginationAComponent } from './components/pagination-a/pagination-a.component';
import { PaginationServiceApiComponent } from './components/pagination-service-api/pagination-service-api.component';
import { PaginationComponent } from './intermediary/pagination/pagination.component';
import { PaginationBComponent } from './components/pagination-b/pagination-b.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    MenubarComponent,
    EmployeeIconPipe,
    PaginationAComponent,
    PaginationServiceApiComponent,
    PaginationComponent,
    PaginationBComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule // <-- Add this
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
