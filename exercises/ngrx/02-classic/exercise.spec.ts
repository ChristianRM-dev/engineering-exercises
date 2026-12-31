import { TestBed } from "@angular/core/testing";
import { provideStore } from "@ngrx/store";
import { expect, it } from "vitest";
import { Exercise, routeProviders } from "./classic";

it("Store ticket counts", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...routeProviders],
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
