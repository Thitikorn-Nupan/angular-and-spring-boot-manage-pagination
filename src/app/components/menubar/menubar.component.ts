import {Component, OnInit} from '@angular/core';
import {MenuItem} from "primeng/api";

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.css'
})
export class MenubarComponent implements OnInit {

  protected items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home'
      },
      {
        label: 'Service',
        icon: 'pi pi-wrench'
      },
      {
        label: 'About',
        icon: 'pi pi-book'
      },
      {
        label: 'Contact',
        icon: 'pi pi-phone'
      },
      {
        label: 'Projects',
        icon: 'pi pi-search',
        items: [
          {
            label: 'Pagination A',
            icon: 'pi pi-reply',
            routerLink:'pagination-a',
          },
          {
            label: 'Pagination B',
            icon: 'pi pi-reply',
            routerLink:'pagination-b'
          },
          {
            label: 'Pagination C',
            icon: 'pi pi-reply',
            routerLink:'pagination-c'
          },
          {
            label: 'Pagination + Service API',
            icon: 'pi pi-reply',
            routerLink:'pagination-service-api'
          },
          /*{
            label: 'Templates',
            icon: 'pi pi-palette',
            items: [
              {
                label: 'Apollo',
                icon: 'pi pi-palette'
              },
              {
                label: 'Ultima',
                icon: 'pi pi-palette'
              }
            ]
          }*/
        ]
      },
    ]
  }

}
