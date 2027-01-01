import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, shareReplay } from "rxjs";

export interface User {
  id: number;
  name: string;
}

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);
  private cached?: Observable<User[]>;
  // Share one request and replay its result until invalidation.
  users() {
    return (this.cached ??= this.http
      .get<User[]>("/api/rxjs-06/users")
      // Cancel unfinished work when the last subscriber leaves.
      .pipe(shareReplay({ bufferSize: 1, refCount: true })));
  }
  invalidate() {
    this.cached = undefined;
  }
}
