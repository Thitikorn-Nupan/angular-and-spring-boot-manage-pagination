import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ResPagination} from "../models/res-pagination";
import {ReqPagination} from "../models/req-pagination";
import {Book} from "../models/book";

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly baseUrl: string = 'http://localhost:8080/api/book';

  constructor(private readonly httpClient: HttpClient) {
  }

  public readsPagination(reqPagination: ReqPagination): Observable<ResPagination> {
    return this.httpClient.post<ResPagination>(this.baseUrl + '/readsPagination', reqPagination)
  }

  public reads(reqPagination: ReqPagination): Observable<Book[]> {
    return this.httpClient.post<Book[]>(this.baseUrl + '/reads', reqPagination)
  }
}
