import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AccessService } from "./services/access.service";
export const guard: CanActivateFn = () => {
  const access = inject(AccessService);
  const router = inject(Router);
  // Returning a URL lets the router handle the redirect.
  return access.allowed() || router.parseUrl("/angular-09/home");
};
