import { provideStore } from "@ngrx/store";
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./solution";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Load users with Effects", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  expect(app.status()).toBe("Loading");
  http.expectOne("/names.json").error(new ProgressEvent("error"));
  expect(app.status()).toBe("Offline");
  app.load();
  http.expectOne("/names.json").flush(["Ada"]);
  expect(app.status()).toBe("Ada");
});
