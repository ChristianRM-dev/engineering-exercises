import { HttpClient } from "@angular/common/http";
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";

import { Exercise } from "./interceptor";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Mark internal requests", async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  const req = http.expectOne("/api/angular-08/users");
  expect(req.request.headers.get("X-Client")).toBe("dashboard");
  req.flush([]);
  const client = TestBed.inject(HttpClient);

  client.get("https://example.org").subscribe();
  const external = http.expectOne("https://example.org");
  expect(external.request.headers.has("X-Client")).toBe(false);
  external.flush([]);
  http.verify();
});

it("leaves directory calls from other exercises unmarked", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const http = TestBed.inject(HttpTestingController);
  TestBed.inject(HttpClient).get("/api/angular-01/users").subscribe();
  const request = http.expectOne("/api/angular-01/users");
  expect(request.request.headers.has("X-Client")).toBe(false);
  request.flush([]);
  http.verify();
});
