import Elysia from "elysia";
import { fileRouter } from "./fileServices";
import { ApiLogger } from "./errorvalidator";
import { userRouter } from "./userService";

export const App = new Elysia({
  name: "app",
  prefix: "/api",
})
  .onRequest((req) => {
    ApiLogger({
      request: req.request,
      path: req.request.url,
    });
  })
  .onError((req) => {
    const url = new URL(req.request.url);

    console.error("Inter Error", req.error);
    console.error("Stack Error", (req.error as any)?.Stack);
    ApiLogger({
      request: req.request,
      path: req.request.url,
      error: req.error,
      code: req.code,
    });
  })
  .use(userRouter)
  .use(fileRouter);
