import { it } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./solution";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Share directory requests", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  app.load();
  http.expectOne("/users.json").flush([]);
  app.load();
  http.expectNone("/users.json");
  app.refresh();
  http.expectOne("/users.json").flush([]);
});
