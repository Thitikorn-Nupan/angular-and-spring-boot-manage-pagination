import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar-3',
  templateUrl: './menubar-3.component.html',
  styleUrl: './menubar-3.component.css'
})
export class Menubar3Component {
  protected isDropdownClicked : boolean = false
  protected readonly routerLinks = [
    {label : 'Home',route : '',routerLinks: []},
    {label : 'Service',route : '',routerLinks: []},
    {label : 'About',route : '',routerLinks: []},
    {label : 'Contact',route : '',routerLinks: []},
    {label : 'Programs', route : '',routerLinks : [
        {label : 'Pagination A',route : 'pagination-a'},
        {label : 'Pagination B',route : 'pagination-b'},
        {label : 'Pagination + Service API ',route : 'pagination-service-api'},
      ]
    },
  ]

  protected onDropdownClicked() {
    this.isDropdownClicked = !this.isDropdownClicked
  }
}
