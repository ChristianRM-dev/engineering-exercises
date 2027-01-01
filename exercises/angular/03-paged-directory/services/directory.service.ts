import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, of, throwError } from "rxjs";

export interface User {
  id: string;
  name: string;
}

export const usersUrl =
  "https://6b37ec5e8c3b7c24131979bd.mockapi.io/api/v1/users";
export const pageSize = 5;

@Injectable()
export class DirectoryService {
  private readonly http = inject(HttpClient);

  users(page: number, name: string) {
    let params = new HttpParams().set("page", page).set("limit", pageSize);
    // HttpParams is immutable. Omit the filter for a blank search.
    if (name) params = params.set("name", name);

    return this.http.get<User[]>(usersUrl, { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        // MockAPI returns this response when a filter matches no rows.
        if (name && error.status === 404 && error.error === "Not found") {
          return of<User[]>([]);
        }
        return throwError(() => error);
      }),
    );
  }
}
