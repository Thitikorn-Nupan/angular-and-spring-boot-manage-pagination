import {Component, OnInit} from '@angular/core';
import {EmployeeService} from "../../services/employee.service";
import {Employee} from "../../models/employee";

@Component({
  selector: 'app-pagination-b',
  templateUrl: './pagination-b.component.html',
  styleUrl: './pagination-b.component.css'
})
export class PaginationBComponent implements OnInit {

  private readonly employeeService: EmployeeService;
  protected declare employees: Employee[];
  protected declare totalPageNumber: number
  protected reloadPage: boolean = false;
  protected totalRowSelected: number = 6;
  protected pageSelected: number = 1
  protected firstPageSelected: number = 0;

  constructor() {
    this.employeeService = new EmployeeService();
  }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees()
    this.totalPageNumber = this.employees.length
    this.firstPageSelected = (this.pageSelected > 1) ? (this.pageSelected - 1) * 6 : 0
  }

  protected onPageChange(event: any) {
    /*
    console.log(event)
    {
        "first": 6, 12 18
        "rows": 6
    }*/
    (event) ? (this.reloadPage = true) : (this.reloadPage = false) ;
    (this.reloadPage) ? setTimeout(() => (this.reloadPage = false),500) : null
  }

}
