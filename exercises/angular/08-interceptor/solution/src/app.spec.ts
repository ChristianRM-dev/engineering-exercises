import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Mark internal requests", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  const req = http.expectOne("/users.json");
  expect(req.request.headers.get("X-Client")).toBe("dashboard");
  req.flush([]);
  app.http.get("https://example.org").subscribe();
  expect(
    http.expectOne("https://example.org").request.headers.has("X-Client"),
  ).toBe(false);
});
