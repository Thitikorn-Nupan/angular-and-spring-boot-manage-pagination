import {Component, OnInit} from '@angular/core';
import {CustomerService} from "../../services/customer.service";
import {UserService} from "../../services/user.service";
import {Customer} from "../../models/customer";
import {User} from "../../models/user";

@Component({
  selector: 'app-pagination-b',
  templateUrl: './pagination-b.component.html',
  styleUrl: './pagination-b.component.css'
})
export class PaginationBComponent implements OnInit {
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
