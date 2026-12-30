import { Component } from "@angular/core";
import { inject, signal, Injectable } from "@angular/core";
import {
  Router,
  Routes,
  RouterLink,
  RouterOutlet,
  CanActivateFn,
  provideRouter,
} from "@angular/router";
export { Router };

@Injectable({ providedIn: "root" })
export class Access {
  allowed = signal(false);
}
@Component({ template: "Access required" })
export class Home {}
const guard: CanActivateFn = () =>
  inject(Access).allowed() || inject(Router).parseUrl("/home");
const routes: Routes = [
  {
    path: "reports",
    canActivate: [guard],
    loadComponent: () => import("./report").then((m) => m.Report),
  },
  { path: "home", component: Home },
  { path: "", redirectTo: "home", pathMatch: "full" },
];
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [provideRouter(routes)];
@Component({
  selector: "lab-root",
  imports: [RouterOutlet, RouterLink],
  template: `<h1>Protect lazy reports</h1>
    <button (click)="access.allowed.set(true)">Sign in</button
    ><a routerLink="/reports">Reports</a><router-outlet />`,
})
export class App {
  access = inject(Access);
}
