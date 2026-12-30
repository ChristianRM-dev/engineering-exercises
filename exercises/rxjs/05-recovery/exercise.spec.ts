import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

import { firstValueFrom, of } from "rxjs";

it("Recover an order lookup", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const fail = vi.fn(() => {
    throw Error();
  });
  expect(await firstValueFrom(app.lookup(fail))).toBe("Offline");
  expect(fail).toHaveBeenCalledTimes(3);
  expect(await firstValueFrom(app.lookup(() => of("OK")))).toBe("OK");
});
