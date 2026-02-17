import {Component, OnInit} from '@angular/core';
import {EmployeeService} from "../../services/employee.service";
import {Employee} from "../../models/employee";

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
  protected pageSelected: number = 1
  protected reloadPage: boolean = true;

  constructor() {
    this.employeeService = new EmployeeService();
  }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees()
    this.totalPageNumber = this.employees.length
    //this.manageEmployeesByPageManual(1)
    this.manageEmployeesByPageAuto(1)
  }

  // Manual Way
  protected manageEmployeesByPageManual(page: number): void {
    let start: number = 0
    let end: number = 1
    if (page === 1) {
      start = 0
      end = 5
    }
    if (page === 2) { // page 2 ... 3 .. 4
      start = 6
      end = 11
    }
    if (page === 3) { // page 2 ... 3 .. 4
      start = 12
      end = 17
    }
    if (page === 4) { // page 2 ... 3 .. 4
      start = 18
      end = 23
    }
    if (page === 5) { // page 2 ... 3 .. 4
      start = 24
      end = 29
    }
    if (page === 6) { // page 2 ... 3 .. 4
      start = 30
      end = 35
    }
    if (page === 7) { // page 2 ... 3 .. 4
      start = 36
      end = 41
    }
    if (page === 8) { // page 2 ... 3 .. 4
      start = 42
      end = this.employees.length - 1
    }
    let employeesHolds: Employee[] = this.employees;
    this.employeesByPageNumber = []
    for (let i : number = start; i <= end; i++) {
      this.employeesByPageNumber.push(employeesHolds[i])
    }
  }

  // Auto Way With Algorithm
  protected manageEmployeesByPageAuto(page: number): void {
    this.reloadPage = true
    setTimeout(() => {
      const pageSize: number = 6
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

  protected setPageNumberSelect(page: number): void {
    this.pageSelected = page
    // this.manageEmployeesByPageManual(this.pageSelected)
    this.manageEmployeesByPageAuto(this.pageSelected)
  }

  protected onUpdatePagePagination(condition: 'P' | 'N'): void {
    if (condition == 'P') {
      this.pageSelected -= 1
    } else {
      this.pageSelected += 1
    }
    // this.manageEmployeesByPageManual(this.pageSelected)
    this.manageEmployeesByPageAuto(this.pageSelected)
  }
}
