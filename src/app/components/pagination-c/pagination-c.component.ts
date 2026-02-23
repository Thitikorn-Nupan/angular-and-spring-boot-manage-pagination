import {Component, OnInit} from '@angular/core';
import {UserService} from "../../services/user.service";
import {CustomerService} from "../../services/customer.service";
import {User} from "../../models/user";
import {Customer} from "../../models/customer";

@Component({
  selector: 'app-pagination-c',
  templateUrl: './pagination-c.component.html',
  styleUrl: './pagination-c.component.css'
})
export class PaginationCComponent implements OnInit {

  private readonly customerService: CustomerService;
  private readonly userService: UserService;
  protected declare customers: Customer[];
  protected declare users: User[];

  constructor() {
    this.customerService = new CustomerService();
    this.userService = new UserService();
  }

  ngOnInit(): void {
    this.customers = this.customerService.getCustomers()
    this.users = this.userService.getUser()
  }

}
