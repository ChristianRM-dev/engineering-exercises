import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";

export interface User {
  id: number;
  name: string;
}

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  // Each subscription starts a new HTTP request.
  users() {
    return this.http.get<User[]>("/api/angular-02/users");
  }
}
