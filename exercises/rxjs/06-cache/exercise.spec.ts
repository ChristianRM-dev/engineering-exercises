import { usersUrl } from "./services/directory.service";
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
  http.expectOne(usersUrl).flush([]);
  app.load();
  http.expectNone(usersUrl);
  expect(app.data()).toBe("No users");
  app.refresh();
  expect(app.data()).toBe("Loading");
  http.expectOne(usersUrl).error(new ProgressEvent("error"));
  expect(app.data()).toBe("Offline");
  app.load();
  http.expectOne(usersUrl).flush([{ id: "1", name: "Ada" }]);
  expect(app.data()).toContain("Ada");
  http.verify();
});
