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

  protected firstPageSelected: number = 0;
  protected totalRowSelected: number = 6;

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

  constructor(private readonly bookService: BookService) {}

  ngOnInit(): void {
    this.bookService.readsPagination(this.reqPagination).subscribe((res: ResPagination) => (res ? this.resPagination = res : null))
    this.firstPageSelected = (this.reqPagination.pageSelect > 1) ? ((this.reqPagination.pageSelect - 1) * this.resPagination.pageSize) : 0
    this.manageBooksByPage(this.reqPagination)
  }

  private manageBooksByPage(reqPagination: ReqPagination): void {
    this.reloadPage = true
    setTimeout(() => {
      this.bookService.reads(reqPagination).subscribe((res: Book[]) => (res ? this.books = res : null))
      this.reloadPage = false
    }, 500)
  }

  protected onPageChange(event: any) {
    /*{
      "page": 2,
      "first": 12,
      "rows": 6,
      "pageCount": 4
    }*/
    this.firstPageSelected = event.first;
    this.reqPagination.pageSelect = event.page + 1
    this.reqPagination.pageSize = event.rows
    this.manageBooksByPage(this.reqPagination)
  }

}
