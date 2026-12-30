import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, Routes } from "@angular/router";
import { catalog } from "./catalog.generated";
import type { Example } from "./entry";

@Component({
  template: `<h1>{{ title }}</h1>
    <button (click)="run()">Run</button>
    <pre>{{ result() }}</pre>`,
})
class CodeExample {
  private data = inject(ActivatedRoute).snapshot.data;
  readonly title: string = this.data["title"];
  private example: Example = this.data["example"];
  result = signal("Run the example");
  async run() {
    try {
      this.result.set(
        JSON.stringify(await this.example.demo(), null, 2) ?? "No result",
      );
    } catch (error) {
      this.result.set(String(error));
    }
  }
}

export const routes: Routes = catalog.flatMap((entry) =>
  (["challenge", "solution"] as const).map((view) => ({
    path: entry.id + "/" + view,
    title: entry.title + " · " + view,
    loadChildren: async (): Promise<Routes> => {
      const exercise = await entry[view]();
      if ("demo" in exercise)
        return [
          {
            path: "",
            component: CodeExample,
            data: { title: entry.title, example: exercise },
          },
        ];
      return [
        {
          path: "",
          component: exercise.Exercise,
          providers: exercise.providers,
          children: exercise.routes,
        },
      ];
    },
  })),
);
routes.push({ path: "**", redirectTo: catalog[0].id + "/challenge" });
