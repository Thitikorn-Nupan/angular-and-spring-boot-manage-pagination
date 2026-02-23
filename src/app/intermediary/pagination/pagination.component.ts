import {Component, Input, OnInit} from '@angular/core';


@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnInit {

  @Input()
  public declare data: any[];
  @Input()
  public pageSelected: number = 1
  @Input()
  public totalRowSelected: number = 6;
  @Input()
  public totalRowPerPage: number[] = [6, 12, 18];
  protected declare totalPageNumber: number
  protected reloadPage: boolean = false;
  protected firstPageSelected: number = 0;
  protected readonly Object : ObjectConstructor = Object;

  constructor() {
  }

  ngOnInit(): void {
    this.totalPageNumber = this.data.length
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
