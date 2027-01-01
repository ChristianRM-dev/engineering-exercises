import { TestBed } from "@angular/core/testing";
import { it, expect } from "vitest";
import { Exercise } from "./cache";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Share directory requests", async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  app.load();
  http.expectOne("/api/rxjs-06/users").flush([]);
  app.load();
  http.expectNone("/api/rxjs-06/users");
  expect(app.data()).toBe("No users");
  app.refresh();
  expect(app.data()).toBe("Loading");
  http.expectOne("/api/rxjs-06/users").error(new ProgressEvent("error"));
  expect(app.data()).toBe("Offline");
  app.load();
  http.expectOne("/api/rxjs-06/users").flush([{ id: 1, name: "Ada" }]);
  expect(app.data()).toContain("Ada");
  http.verify();
});
