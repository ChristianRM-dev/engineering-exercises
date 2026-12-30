import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./example";
import * as lab from "./example";

it("Test overlapping jobs", async () => {
  TestBed.configureTestingModule({
    providers: [...providers],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  // TODO Implement the acceptance tests
  expect(Exercise).toBeDefined();
});
