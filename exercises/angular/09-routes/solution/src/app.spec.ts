import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Protect lazy reports", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const router = TestBed.inject(lab.Router);
  await router.navigateByUrl("/reports");
  expect(router.url).toBe("/home");
  app.access.allowed.set(true);
  await router.navigateByUrl("/reports");
  expect(router.url).toBe("/reports");
});
