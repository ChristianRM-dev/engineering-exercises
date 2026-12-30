import { Component } from "@angular/core";
import { inject, signal, Injectable } from "@angular/core";
import { Router, Routes, RouterLink, RouterOutlet } from "@angular/router";
export { Router };

@Injectable({ providedIn: "root" })
export class Access {
  allowed = signal(false);
}
@Component({ template: "Access required" })
export class Home {}
export const routes: Routes = [{ path: "**", component: Home }];

@Component({
  selector: "angular-09-challenge",
  imports: [RouterOutlet, RouterLink],
  template: `<h1>Protect lazy reports</h1>
    <button (click)="access.allowed.set(true)">Sign in</button
    ><a routerLink="reports">Reports</a><router-outlet />`,
})
export class Exercise {
  // TODO Reports are available to signed-in users. Lazy load Report on the reports child route and protect navigation using a functional guard. Redirect anonymous users to the home child route. After sign-in /reports displays Revenue.
  access = inject(Access);
}
