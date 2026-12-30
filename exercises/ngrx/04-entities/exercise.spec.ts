import { provideStore } from "@ngrx/store";
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./solution";

it("Normalize stock items", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), ...providers],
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
