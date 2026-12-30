import { provideRouter } from "@angular/router";
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";
import * as lab from "./solution";

it("Protect lazy reports", async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: "angular-09/solution", children: lab.routes }]),
    ],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const router = TestBed.inject(lab.Router);
  await router.navigateByUrl("/angular-09/solution/reports");
  expect(router.url).toBe("/angular-09/solution/home");
  app.access.allowed.set(true);
  await router.navigateByUrl("/angular-09/solution/reports");
  expect(router.url).toBe("/angular-09/solution/reports");
});
