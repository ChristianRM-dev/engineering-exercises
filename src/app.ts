import { Component, computed, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { filter, map } from "rxjs";
import { catalog } from "./catalog.generated";

@Component({
  selector: "practice-root",
  imports: [RouterOutlet],
  templateUrl: "./app.html",
  styleUrl: "./app.css",
})
export class App {
  private router = inject(Router);
  // Read the final URL after redirects so the menu follows navigation.
  // toSignal also handles cleanup for long-lived router events.
  private segments = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split("/")),
    ),
    { initialValue: this.router.url.split("/") },
  );
  readonly topics = [...new Set(catalog.map((item) => item.category))];
  readonly entry = computed(
    () => catalog.find((item) => item.id === this.segments()[1]) ?? catalog[0],
  );

  readonly exercises = computed(() =>
    catalog.filter((item) => item.category === this.entry().category),
  );
  selectTopic(category: string) {
    this.selectExercise(catalog.find((item) => item.category === category)!.id);
  }
  selectExercise(id: string) {
    void this.router.navigate(["/", id]);
  }
}
