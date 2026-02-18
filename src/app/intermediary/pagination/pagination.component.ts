import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnInit {

  @Input()
  public pageSize : number = 6;
  @Input()
  public pageSelected : number = 1;
  @Input()
  public declare data : any[]
  protected declare dataByPageNumber : any[]
  protected declare totalPageNumber : number ;
  protected reloadPage: boolean = true;
  protected readonly Object : ObjectConstructor = Object;

  ngOnInit(): void {
    this.totalPageNumber = this.data.length
    this.manageDataByPageAuto(this.pageSelected)
  }

  protected manageDataByPageAuto(page: number): void {
    this.reloadPage = true
    setTimeout(() => {
      let start: number = (page - 1) * this.pageSize
      let end: number = start + this.pageSize - 1
      let dataHolds: any[] = this.data;
      this.dataByPageNumber = []
      for (let i: number = start; i <= end; i++) {
        if (page == this.getTotalPageNumberAsArray().length) { //
          end = this.data.length - 1
        }
        this.dataByPageNumber.push(dataHolds[i])
      }
      this.reloadPage = false
    },500)
  }

  protected getTotalPageNumberAsArray(): number[] {
    // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
    let totalPage: number = Math.ceil(this.totalPageNumber / this.pageSize);
    let arrayTotal: number[] = [];
    for (let i: number = 1; i <= totalPage; i++) {
      arrayTotal.push(i);
    }
    return arrayTotal;
  }

  protected setPageNumberSelect(page: number): void {
    this.pageSelected = page
    this.manageDataByPageAuto(this.pageSelected)
  }

  protected onUpdatePagePagination(condition: 'P' | 'N'): void {
    if (condition == 'P') {
      this.pageSelected -= 1
    } else {
      this.pageSelected += 1
    }
    this.manageDataByPageAuto(this.pageSelected)
  }

}
