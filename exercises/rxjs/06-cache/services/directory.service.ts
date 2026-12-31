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
  // refCount releases unfinished work when readers leave. Completed responses remain cached until the field is replaced.
  private cached?: Observable<User[]>;
  users() {
    return (this.cached ??= this.http
      .get<User[]>("/api/rxjs-06/users")
      .pipe(shareReplay({ bufferSize: 1, refCount: true })));
  }
  invalidate() {
    this.cached = undefined;
  }
}
