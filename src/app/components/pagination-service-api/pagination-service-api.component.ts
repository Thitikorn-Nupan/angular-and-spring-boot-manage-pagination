import {Component, OnInit} from '@angular/core';
import {Book} from "../../models/book";
import {ReqPagination} from "../../models/req-pagination";
import {ResPagination} from "../../models/res-pagination";
import {BookService} from "../../services/book.service";

@Component({
  selector: 'app-pagination-service-api',
  templateUrl: './pagination-service-api.component.html',
  styleUrl: './pagination-service-api.component.css'
})
export class PaginationServiceApiComponent implements OnInit {

  protected declare books: Book[];
  protected reloadPage: boolean = true;
  protected reqPagination: ReqPagination = {
    pageSize: 6,
    pageSelect: 1,
  }
  protected resPagination: ResPagination = {
    pageSize: 6,
    totalData: 0,
    totalPages: 0,
  }
  protected readonly Object : ObjectConstructor = Object;

  constructor(private readonly bookService: BookService) {
  }

  ngOnInit(): void {
    this.bookService.readsPagination(this.reqPagination).subscribe((res: ResPagination) => (res ? this.resPagination = res : null))
    this.manageBooksByPage(this.reqPagination)
  }

  protected getTotalPageNumberAsArray(): number[] {
    let arrayTotal: number[] = [];
    for (let i: number = 1; i <= this.resPagination.totalPages; i++) {
      arrayTotal.push(i);
    }
    return arrayTotal;
  }

  protected setPageNumberSelect(page: number): void {
    this.reqPagination.pageSelect = page
    this.manageBooksByPage(this.reqPagination)
  }

  protected onUpdatePagePagination(condition: 'P' | 'N'): void {
    if (condition == 'P') {
      this.reqPagination.pageSelect -= 1
    } else {
      this.reqPagination.pageSelect += 1
    }
    this.manageBooksByPage(this.reqPagination)
  }

  private manageBooksByPage(reqPagination: ReqPagination): void {
    this.reloadPage = true
    setTimeout(() => {
      this.bookService.reads(reqPagination).subscribe((res: Book[]) => (res ? this.books = res : null))
      this.reloadPage = false
    }, 500)
  }

}
