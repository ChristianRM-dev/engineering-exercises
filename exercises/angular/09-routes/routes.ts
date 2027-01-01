import { Component, inject } from "@angular/core";
import { RouterLink, RouterOutlet, Routes } from "@angular/router";
import { guard } from "./access.guard";
import { Home } from "./home";
import { AccessService } from "./services/access.service";
// The guard and the page share this route's access flag.
export const routeProviders = [AccessService];
export const routes: Routes = [
  {
    path: "reports",
    canActivate: [guard],
    loadComponent: () => import("./report").then((m) => m.Report),
  },
  { path: "home", component: Home },
  { path: "", redirectTo: "home", pathMatch: "full" },
];

@Component({
  selector: "angular-09-review",
  imports: [RouterOutlet, RouterLink],
  templateUrl: "./routes.html",
  styleUrl: "./routes.css",
})
export class Exercise {
  readonly access = inject(AccessService);
}
