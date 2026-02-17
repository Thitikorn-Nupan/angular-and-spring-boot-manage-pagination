import {Employee} from "../models/employee";

export class EmployeeService {

  private readonly employees: Employee[];

  constructor() {
    this.employees = [];
    for (let i : number = 1 ; i <= 61; i++) {
      this.employees.push({id:i + 100, imageUrl:'assets/images/programmer.png',fullname:'alex slider',position:'fullstack developer', salary : 30000,age :26});
    }
  }

  public getEmployees() {
    return this.employees;
  }
}
