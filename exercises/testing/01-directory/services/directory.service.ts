import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { map } from "rxjs";

export interface User {
  id: number;
  name: string;
}

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  users() {
    return this.http.get<User[]>("/api/testing-01/users");
  }
  // Expose only the names the view needs.
  names() {
    return this.users().pipe(map((users) => users.map((user) => user.name)));
  }
}
