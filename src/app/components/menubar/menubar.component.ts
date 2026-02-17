import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.css'
})
export class MenubarComponent {
  protected navBars : {label : string,routerLink:string , style: any }[]
  constructor() {
    this.navBars = [
      {label : 'Understand Pagination Bootstrap 5',routerLink:'',style : null},
      {label : 'Pagination A',routerLink:'pagination-a',style : {'cursor' : 'pointer'}},
      {label : 'Pagination B (Apply Parent/Child Component)',routerLink:'pagination-b',style : {'cursor' : 'pointer'}},
      {label : 'Pagination + Service API',routerLink:'pagination-service-api',style : {'cursor' : 'pointer'}},
    ]
  }
}
