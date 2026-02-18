import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeIcon'
})
export class EmployeeIconPipe implements PipeTransform {

  private employeesUrl : string[] = [
    "https://img.icons8.com/?size=100&id=23242&format=png&color=000000",
    "https://img.icons8.com/?size=100&id=108296&format=png&color=000000",
    "https://img.icons8.com/?size=100&id=23237&format=png&color=000000",
    "https://img.icons8.com/?size=100&id=23238&format=png&color=000000",
  ]

  transform(imageUrl : string): string {
    imageUrl = this.employeesUrl[this.getRandomElementEmployeesUrl()];
    return imageUrl
  }

  private getRandomElementEmployeesUrl() : number {
    return Math.floor(Math.random() * 3); // 0 - 3
  }

}
