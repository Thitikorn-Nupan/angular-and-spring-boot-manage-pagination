import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar-1',
  templateUrl: './menubar-1.component.html',
  styleUrl: './menubar-1.component.css'
})
export class Menubar1Component {
  protected isDropdownClicked : boolean = false
  protected readonly routerLinks = [
    {label : 'Home',route : ''},
    {label : 'Todo 0',route : ''},
    {label : 'Todo 1',route : ''},
    {label : 'Todo 2',route : ''},
  ]

  protected onDropdownClicked() {
    this.isDropdownClicked = !this.isDropdownClicked
  }
}
