import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, shareReplay } from "rxjs";

export interface User {
  id: string;
  name: string;
}

export const usersUrl =
  "https://6b37ec5e8c3b7c24131979bd.mockapi.io/api/v1/users";

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  private cached?: Observable<User[]>;
  // Share one request and replay its result until invalidation.
  users() {
    return (this.cached ??= this.http
      .get<User[]>(usersUrl)
      // Cancel unfinished work when the last subscriber leaves.
      .pipe(shareReplay({ bufferSize: 1, refCount: true })));
  }
  invalidate() {
    this.cached = undefined;
  }
}
