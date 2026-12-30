import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Build a score control", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const button = fixture.nativeElement.querySelector("button");
  button.click();
  expect(app.score.value).toBe(3);
  button.dispatchEvent(new Event("blur"));
  expect(app.score.touched).toBe(true);
  app.score.disable();
  fixture.detectChanges();
  button.click();
  expect(app.score.value).toBe(3);
});
