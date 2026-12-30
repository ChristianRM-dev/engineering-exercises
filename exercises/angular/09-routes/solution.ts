// Returning a UrlTree lets the router redirect atomically. Enforce real permissions on the server too.
import { Component } from "@angular/core";
import { inject, signal, Injectable } from "@angular/core";
import {
  Router,
  Routes,
  RouterLink,
  RouterOutlet,
  CanActivateFn,
} from "@angular/router";
export { Router };

@Injectable({ providedIn: "root" })
export class Access {
  allowed = signal(false);
}
@Component({ template: "Access required" })
export class Home {}
const guard: CanActivateFn = () =>
  inject(Access).allowed() ||
  inject(Router).parseUrl("/angular-09/solution/home");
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
  selector: "angular-09-solution",
  imports: [RouterOutlet, RouterLink],
  template: `<h1>Protect lazy reports</h1>
    <button (click)="access.allowed.set(true)">Sign in</button
    ><a routerLink="reports">Reports</a><router-outlet />`,
})
export class Exercise {
  access = inject(Access);
}
