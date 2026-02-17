import {Customer} from "../models/customer";

export class CustomerService {

  private readonly customers: Customer[];

  constructor() {
    this.customers = [];
    for (let i : number = 1 ; i <= 16; i++) {
      this.customers.push({id:i + 100, imageUrl:'assets/images/programmer.png',fullname:'alex slider',position:'premium', salary : 30000,age :26});
    }
  }

  public getCustomers() : Customer[] {
    return this.customers;
  }
}
