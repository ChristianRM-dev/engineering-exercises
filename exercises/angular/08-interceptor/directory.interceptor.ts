import { HttpInterceptorFn } from "@angular/common/http";
import { markDirectory, usersUrl } from "./services/directory.service";

export const identify: HttpInterceptorFn = (req, next) => {
  if (req.url !== usersUrl || !req.context.get(markDirectory)) return next(req);
  return next(req.clone({ setHeaders: { "X-Client": "dashboard" } }));
};
