import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Directory request states", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  http.expectOne("/users.json").error(new ProgressEvent("error"));
  expect(app.state()).toBe("Retry");
  app.load();
  http.expectOne("/users.json").flush([]);
  expect(app.state()).toBe("No users");
});
