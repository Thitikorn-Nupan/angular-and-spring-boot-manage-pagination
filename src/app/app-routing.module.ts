import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PaginationAComponent} from "./components/pagination-a/pagination-a.component";
import {PaginationBComponent} from "./components/pagination-b/pagination-b.component";
import {PaginationCComponent} from "./components/pagination-c/pagination-c.component";
import {PaginationServiceApiComponent} from "./components/pagination-service-api/pagination-service-api.component";

const routes: Routes = [
  {path: 'pagination-a', component: PaginationAComponent},
  {path: 'pagination-b', component: PaginationBComponent},
  {path: 'pagination-c', component: PaginationCComponent},
  {path: 'pagination-service-api', component: PaginationServiceApiComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
