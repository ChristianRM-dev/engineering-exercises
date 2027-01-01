import { usersUrl } from "./services/directory.service";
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
  const req = http.expectOne(usersUrl);
  expect(req.request.headers.get("X-Client")).toBe("dashboard");
  expect(app.result()).toBe("Loading");
  req.flush([]);
  expect(app.result()).toBe("No users");
  app.load();
  http.expectOne(usersUrl).error(new ProgressEvent("error"));
  expect(app.result()).toBe("Offline");
  app.load();
  http.expectOne(usersUrl).flush([{ id: "1", name: "Ada" }]);
  expect(app.result()).toBe("Loaded");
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
  TestBed.inject(HttpClient).get(usersUrl).subscribe();
  const request = http.expectOne(usersUrl);
  expect(request.request.headers.has("X-Client")).toBe(false);
  request.flush([]);
  http.verify();
});
