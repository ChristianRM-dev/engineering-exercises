import { Component } from "@angular/core";
import { inject, signal, Injectable } from "@angular/core";
import {
  Router,
  Routes,
  RouterLink,
  RouterOutlet,
  provideRouter,
} from "@angular/router";
export { Router };

@Injectable({ providedIn: "root" })
export class Access {
  allowed = signal(false);
}
@Component({ template: "Access required" })
export class Home {}
const routes: Routes = [{ path: "**", component: Home }];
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
  // TODO Reports are available to signed-in users. Lazy load Report at /reports and protect navigation using a functional guard. Redirect anonymous users to /home. After sign-in /reports displays Revenue.
  access = inject(Access);
}
