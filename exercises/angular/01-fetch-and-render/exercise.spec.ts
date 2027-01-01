import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { usersUrl } from "./services/directory.service";
import { Exercise } from "./fetch-and-render";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Fetch the team directory", () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(fixture.componentInstance.users()).toEqual([]);
  http.expectOne(usersUrl).flush([{ id: "1", name: "Ada" }]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  http.verify();
});

it("cancels the pending request when the component is destroyed", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const fixture = TestBed.createComponent(Exercise);
  const req = TestBed.inject(HttpTestingController).expectOne(usersUrl);
  fixture.destroy();
  expect(req.cancelled).toBe(true);
});
