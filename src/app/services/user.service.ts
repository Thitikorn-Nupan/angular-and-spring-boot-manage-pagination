import { User} from "../models/user";

export class UserService {

  private readonly users: User[];

  constructor() {
    this.users = [];
    for (let i : number = 1 ; i <= 44; i++) {
      this.users.push({id:i + 100, imageUrl:'assets/images/programmer.png',fullname:'alex slider',position:'admin', salary : 30000,age :26});
    }
  }

  public getUser() : User[] {
    return this.users;
  }
}
