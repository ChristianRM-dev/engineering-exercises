import { usersUrl } from "./services/directory.service";
import { TestBed } from "@angular/core/testing";
import { provideStore } from "@ngrx/store";
import { expect, it } from "vitest";
import { Exercise, routeProviders } from "./effects";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Load users with Effects", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...routeProviders, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  expect(app.status()).toBe("Loading");
  http.expectOne(usersUrl).error(new ProgressEvent("error"));
  expect(app.status()).toBe("Offline");
  app.load();
  http.expectOne(usersUrl).flush([{ id: "1", name: "Ada" }]);
  expect(app.status()).toBe("Ada");
  app.load();
  http.expectOne(usersUrl).flush([]);
  expect(app.status()).toBe("No users");
  http.verify();
});
