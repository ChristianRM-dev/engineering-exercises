import { provideStore } from "@ngrx/store";
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./solution";

it("Store ticket counts", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...providers],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.open();
  app.open();
  expect(app.count()).toBe(2);
  app.resolve();
  app.resolve();
  app.resolve();
  expect(app.count()).toBe(0);
});
