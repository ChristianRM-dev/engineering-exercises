import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { expect, it } from "vitest";
import * as lab from "./routes";
import { Exercise } from "./routes";

it("Protect lazy reports", async () => {
  TestBed.configureTestingModule({
    providers: [
      ...lab.routeProviders,
      provideRouter([{ path: "angular-09", children: lab.routes }]),
    ],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const router = TestBed.inject(Router);
  await router.navigateByUrl("/angular-09/reports");
  expect(router.url).toBe("/angular-09/home");
  app.access.allowed.set(true);
  await router.navigateByUrl("/angular-09/reports");
  expect(router.url).toBe("/angular-09/reports");
});
