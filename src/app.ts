import { Component, computed, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  NavigationEnd,
} from "@angular/router";
import { filter, map } from "rxjs";
import { catalog } from "./catalog.generated";

@Component({
  selector: "practice-root",
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav aria-label="Practice">
      <label
        >Topic
        <select
          id="category"
          #topic
          [value]="entry().category"
          (change)="selectTopic(topic.value)"
        >
          @for (category of topics; track category) {
            <option
              [value]="category"
              [selected]="entry().category === category"
            >
              {{ category }}
            </option>
          }
        </select></label
      >
      <label
        >Exercise
        <select
          id="exercise"
          #exercise
          [value]="entry().id"
          (change)="selectExercise(exercise.value)"
        >
          @for (item of exercises(); track item.id) {
            <option [value]="item.id" [selected]="entry().id === item.id">
              {{ item.id.slice(-2) }} · {{ item.title }}
            </option>
          }
        </select></label
      >
      <div>
        <a
          id="challenge"
          [routerLink]="['/', entry().id, 'challenge']"
          routerLinkActive="active"
          ariaCurrentWhenActive="page"
          >Challenge</a
        >
        <a
          id="solution"
          [routerLink]="['/', entry().id, 'solution']"
          routerLinkActive="active"
          ariaCurrentWhenActive="page"
          >Solution</a
        >
      </div>
    </nav>
    <p id="brief">{{ entry().brief }}</p>
    <code id="source">{{ entry().path }}{{ view() }}{{ entry().suffix }}</code>
    <hr />
    <main><router-outlet /></main>
  `,
})
export class App {
  private router = inject(Router);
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
  readonly view = computed(() =>
    this.segments()[2] === "solution" ? "solution" : "challenge",
  );
  readonly exercises = computed(() =>
    catalog.filter((item) => item.category === this.entry().category),
  );
  selectTopic(category: string) {
    this.selectExercise(catalog.find((item) => item.category === category)!.id);
  }
  selectExercise(id: string) {
    void this.router.navigate(["/", id, "challenge"]);
  }
}
