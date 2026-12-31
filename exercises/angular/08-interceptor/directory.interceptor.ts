import { HttpInterceptorFn } from "@angular/common/http";
export const identify: HttpInterceptorFn = (req, next) =>
  next(
    req.url === "/api/angular-08/users"
      ? req.clone({ setHeaders: { "X-Client": "dashboard" } })
      : req,
  );
