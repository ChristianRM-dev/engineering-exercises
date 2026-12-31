import { TestBed } from "@angular/core/testing";
import { it } from "vitest";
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
  app.refresh();
  http.expectOne("/api/rxjs-06/users").flush([]);
});
