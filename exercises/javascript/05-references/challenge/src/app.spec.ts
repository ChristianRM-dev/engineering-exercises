import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import * as work from "./work.js";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Fix a leaking profile edit", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const original = { address: { city: "Quito" }, preferences: {} };
  const draft = work.edit(original, "Lima");
  expect(draft.address.city).toBe("Lima");
  expect(original.address.city).toBe("Quito");
  expect(draft.preferences).toBe(original.preferences);
});
