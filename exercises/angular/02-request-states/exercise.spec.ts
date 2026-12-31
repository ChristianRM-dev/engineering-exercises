import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./request-states";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Directory request states", async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  http.expectOne("/api/angular-02/users").error(new ProgressEvent("error"));
  expect(app.state()).toBe("Retry");
  app.load();
  http.expectOne("/api/angular-02/users").flush([]);
  expect(app.state()).toBe("No users");
});
