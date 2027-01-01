import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { map } from "rxjs";

export interface User {
  id: string;
  name: string;
}

export const usersUrl =
  "https://6b37ec5e8c3b7c24131979bd.mockapi.io/api/v1/users";

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  users() {
    return this.http.get<User[]>(usersUrl);
  }
  // Expose only the names the view needs.
  names() {
    return this.users().pipe(map((users) => users.map((user) => user.name)));
  }
}
