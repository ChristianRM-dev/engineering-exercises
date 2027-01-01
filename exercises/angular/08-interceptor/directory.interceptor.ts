import { HttpInterceptorFn } from "@angular/common/http";
export const identify: HttpInterceptorFn = (req, next) =>
  next(
    // Only this exercise's endpoint receives the extra header.
    req.url === "/api/angular-08/users"
      ? req.clone({ setHeaders: { "X-Client": "dashboard" } })
      : req,
  );
