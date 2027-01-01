import { Routes } from "@angular/router";
import { catalog } from "./catalog.generated";
import { CodeExample } from "./code-example";

export const routes: Routes = catalog.map((entry) => ({
  path: entry.id,
  title: entry.title,
  loadChildren: async (): Promise<Routes> => {
    const exercise = await entry.load();
    // Language examples use the shared runner instead of a component.
    if ("demo" in exercise) {
      return [
        {
          path: "",
          component: CodeExample,
          data: { title: entry.title, example: exercise },
        },
      ];
    }
    return [
      {
        path: "",
        component: exercise.Exercise,
        providers: exercise.routeProviders,
        children: exercise.routes,
      },
    ];
  },
}));
// Keep old bookmarks after merging request states into the directory.
routes.push({
  path: "angular-02",
  redirectTo: "angular-01",
  pathMatch: "full",
});
routes.push({ path: "**", redirectTo: catalog[0].id });
