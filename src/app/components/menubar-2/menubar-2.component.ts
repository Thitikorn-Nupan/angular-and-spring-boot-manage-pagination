import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar-2',
  templateUrl: './menubar-2.component.html',
  styleUrl: './menubar-2.component.css'
})
export class Menubar2Component {
  protected readonly routerLinks = [
    {label : 'Home',route : ''},
    {label : 'Todo 0',route : ''},
    {label : 'Todo 1',route : ''},
    {label : 'Todo 2',route : ''},
  ]
}
