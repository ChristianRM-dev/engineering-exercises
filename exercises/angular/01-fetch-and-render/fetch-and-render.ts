import { Subject, startWith, switchMap, map, catchError, of } from "rxjs";
import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { DirectoryService } from "./services/directory.service";

@Component({
  providers: [DirectoryService],
  selector: "angular-01-review",
  templateUrl: "./fetch-and-render.html",
  styleUrl: "./fetch-and-render.css",
})
export class Exercise {
  private readonly directory = inject(DirectoryService);
  private readonly reload = new Subject<void>();

  // Each GET completes, but the retry stream stays open.
  // toSignal unsubscribes when Angular destroys this component.
  readonly directoryState = toSignal(
    this.reload.pipe(
      // Trigger the first load before any retry clicks.
      startWith(undefined),
      switchMap(() =>
        this.directory.users().pipe(
          map((users) => ({ status: "ready", users }) as const),
          // Keep the retry stream alive after a failed request.
          catchError(() => of({ status: "error" } as const)),
          startWith({ status: "loading" } as const),
        ),
      ),
    ),
    // The loading state is emitted synchronously.
    { requireSync: true },
  );

  retry() {
    this.reload.next();
  }
}
