import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Task CRUD", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.add("  ");
  app.add("Ship");
  app.remove(1);
  app.rename(2, "Pack");
  expect(app.tasks()).toEqual([{ id: 2, name: "Pack" }]);
});
