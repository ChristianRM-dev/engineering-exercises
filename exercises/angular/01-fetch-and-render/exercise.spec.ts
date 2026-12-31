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
  http.expectOne("/api/angular-01/users").flush([{ id: 1, name: "Ada" }]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  http.verify();
});
