import { TestBed } from "@angular/core/testing";
import { provideStore } from "@ngrx/store";
import { expect, it } from "vitest";
import { Exercise, routeProviders } from "./entities";

it("Normalize stock items", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...routeProviders],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.save("A", "One");
  app.save("A", "Two");
  expect(app.rows()).toEqual([{ id: "A", name: "Two" }]);
  app.remove("A");
  expect(app.rows()).toEqual([]);
});
