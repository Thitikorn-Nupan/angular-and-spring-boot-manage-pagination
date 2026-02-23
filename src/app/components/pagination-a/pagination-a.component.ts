import {Component, OnInit} from '@angular/core';
import {Employee} from "../../models/employee";
import {EmployeeService} from "../../services/employee.service";


@Component({
  selector: 'app-pagination-a',
  templateUrl: './pagination-a.component.html',
  styleUrl: './pagination-a.component.css'
})
export class PaginationAComponent implements OnInit {

  private readonly employeeService: EmployeeService;
  protected declare employees: Employee[];
  protected declare employeesByPageNumber: Employee[];
  protected declare totalPageNumber: number
  protected reloadPage: boolean = true;
  protected pageSelected: number = 1
  protected firstPageSelected: number = 0;
  protected totalRowSelected: number = 6;

  constructor() {
    this.employeeService = new EmployeeService();
  }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees()
    this.totalPageNumber = this.employees.length
    this.firstPageSelected = (this.pageSelected > 1) ? (this.pageSelected - 1) * 6 : 0
    this.manageEmployeesByPageAuto(this.pageSelected)
  }

  protected manageEmployeesByPageAuto(page: number): void {
    this.reloadPage = true
    setTimeout(() => {
      const pageSize: number = this.totalRowSelected
      let start: number = (page - 1) * pageSize
      let end: number = start + pageSize - 1
      let employeesHolds: Employee[] = this.employees;
      this.employeesByPageNumber = []
      for (let i: number = start; i <= end; i++) {
        if (page == this.getTotalPageNumberAsArray().length) { //
          end = this.employees.length - 1
        }
        this.employeesByPageNumber.push(employeesHolds[i])
      }
      this.reloadPage = false
    },500)
  }


  protected getTotalPageNumberAsArray(): number[] {
    // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
    let totalPage: number = Math.ceil(this.totalPageNumber / 6);
    let arrayTotal: number[] = [];
    for (let i: number = 1; i <= totalPage; i++) {
      arrayTotal.push(i);
    }
    return arrayTotal;
  }


  protected onPageChange(event: any) {
    /*
    console.log(event)
    {
        "page": 1,
        "first": 10,
        "rows": 10,
        "pageCount": 12
    }*/
    this.firstPageSelected = event.first;
    this.totalRowSelected = event.rows;
    this.pageSelected = event.page + 1
    this.manageEmployeesByPageAuto(this.pageSelected)
  }
}
