import Elysia from "elysia";
import { auth } from "./auth/auth";

export const userService = new Elysia({
  name: "userService",
})
  .derive({ as: "global" }, async ({ request: { headers } }) => {
    return {
      session: await auth.api.getSession({ headers }),
    };
  })
  .macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({ headers });
        if (!session) return status(401);
        return { session };
      },
    },
  });

export const userRouter = new Elysia({
  name: "userRouter",
})
  .mount(auth.handler)
  .use(userService)
  .get("/me", async ({ session }) => {
    return session;
  });
