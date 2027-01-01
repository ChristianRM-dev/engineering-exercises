import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { it, expect } from "vitest";
import { Exercise } from "./paged-directory";
import { usersUrl } from "./services/directory.service";

function setup() {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const fixture = TestBed.createComponent(Exercise);
  const http = TestBed.inject(HttpTestingController);
  function request(page: number, name: string | null = null) {
    const req = http.expectOne((r) => r.url === usersUrl && r.method === "GET");
    expect(req.request.params.get("page")).toBe(String(page));
    expect(req.request.params.get("limit")).toBe("5");
    expect(req.request.params.get("name")).toBe(name);
    return req;
  }
  function view() {
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }
  return { app: fixture.componentInstance, http, request, view };
}

it("keeps the submitted filter while paging and resets on a new search", () => {
  const { app, http, request, view } = setup();
  const users = Array.from({ length: 5 }, (_, i) => ({
    id: String(i + 1),
    name: "Ada " + i,
  }));
  expect(view().textContent).toContain("Loading");
  request(1).flush(users);
  app.search(" Ada & Co ");
  request(1, "Ada & Co").flush(users);
  const buttons = view().querySelectorAll("button");
  expect(buttons[1].disabled).toBe(true);
  buttons[2].click();
  request(2, "Ada & Co").flush([]);
  expect(view().textContent).toContain("No more users");
  expect(view().querySelectorAll("button")[2].disabled).toBe(true);
  view().querySelectorAll("button")[1].click();
  request(1, "Ada & Co").flush(users);
  app.load(2);
  request(2, "Ada & Co").flush(users.slice(0, 1));
  expect(view().querySelectorAll("button")[2].disabled).toBe(true);
  app.search(" ");
  request(1).flush(users);
  http.verify();
});
it("distinguishes an empty filter result from a request failure", () => {
  const { app, http, request, view } = setup();
  request(1).flush([]);
  app.search("unknown");
  request(1, "unknown").flush("Not found", {
    status: 404,
    statusText: "Not Found",
  });
  expect(view().textContent).toContain("No matches");
  app.search("Lin");
  request(1, "Lin").flush(null, { status: 503, statusText: "Unavailable" });
  expect(view().textContent).toContain("Could not load");
  view().querySelectorAll("button")[1].click();
  request(1, "Lin").flush([{ id: "1", name: "Lin" }]);
  expect(view().textContent).toContain("Lin");
  http.verify();
});
