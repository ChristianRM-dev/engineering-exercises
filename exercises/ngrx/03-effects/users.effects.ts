import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, of, switchMap } from "rxjs";
import { DirectoryService } from "./services/directory.service";

import { failure, load, success } from "./users.state";
@Injectable()
export class Lookup {
  private readonly actions = inject(Actions);
  private readonly directory = inject(DirectoryService);
  readonly request = createEffect(() => {
    return this.actions.pipe(
      ofType(load),
      switchMap(() =>
        this.directory.names().pipe(
          map((names) => success({ names })),
          // Handle errors inside the request so future load actions still work.
          catchError(() => of(failure())),
        ),
      ),
    );
  });
}
