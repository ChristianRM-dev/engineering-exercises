import {
  HttpClient,
  HttpContext,
  HttpContextToken,
} from "@angular/common/http";
import { Injectable, inject } from "@angular/core";

export interface User {
  id: string;
  name: string;
}

export const usersUrl =
  "https://6b37ec5e8c3b7c24131979bd.mockapi.io/api/v1/users";

// Opt in per request because other exercises use the same URL.
export const markDirectory = new HttpContextToken(() => false);

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  // Each subscription starts a new HTTP request.
  users() {
    return this.http.get<User[]>(usersUrl, {
      context: new HttpContext().set(markDirectory, true),
    });
  }
}
