import { usersUrl } from "./services/directory.service";
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./fetch-and-render";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Fetch the team directory", async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  http.expectOne(usersUrl).flush([{ id: "1", name: "Ada" }]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  http.verify();
});

it("recovers from an error and distinguishes empty results from loading", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const fixture = TestBed.createComponent(Exercise);
  const http = TestBed.inject(HttpTestingController);
  const url = usersUrl;
  const view = () => {
    fixture.detectChanges();
    return fixture.nativeElement.textContent;
  };
  expect(view()).toContain("Loading");
  http.expectOne(url).flush(null, { status: 503, statusText: "Unavailable" });
  expect(view()).toContain("Could not load");
  fixture.nativeElement.querySelector("button").click();
  expect(view()).toContain("Loading");
  http.expectOne(url).flush([]);
  expect(view()).toContain("No users");
  http.verify();
});
it("cancels the pending request when the component is destroyed", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const fixture = TestBed.createComponent(Exercise);
  const req = TestBed.inject(HttpTestingController).expectOne(usersUrl);
  fixture.destroy();
  expect(req.cancelled).toBe(true);
});
