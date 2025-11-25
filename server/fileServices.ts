import Elysia from "elysia";
import { DeleteFile, GetFileMetadata, s3, uploadFile } from "./files";
import { UploadSchema } from "./lib/zod-schemas";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { files } from "./db/schema";
import z from "zod";
import { userService } from "./userService";

export const fileRouter = new Elysia({
  prefix: "/files",
})
  .use(userService)
  .get("/:id", async ({ params, set }) => {
    const meta = await GetFileMetadata(params.id);

    if (!meta) {
      set.status = 404;
      return { error: "File not found" };
    }

    set.headers["Content-Type"] = meta.contentType;
    set.headers["Content-Disposition"] =
      `attachment; filename="${encodeURIComponent(meta.filename)}"`;

    const s3File = s3.file(meta.id);

    return new Response(s3File.stream(), {
      headers: {
        "Content-Type": meta.contentType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(meta.filename)}"`,
      },
    });
  })
  .get("/:id/data", async ({ params, set }) => {
    const meta = await GetFileMetadata(params.id);

    if (!meta) {
      set.status = 404;
      return {
        error: "File not found",
      };
    }

    const s3File = s3.file(meta.id);

    return {
      contentType: meta.contentType,
      fileName: meta.filename,
      size: (await s3File.stat()).size,
    };
  })
  .get(
    "/",
    async ({ query }) => {
      if (!query.ownerId) return [];

      return await db.query.files.findMany({
        where: eq(files.ownerId, query.ownerId),
      });
    },
    {
      query: z.object({
        ownerId: z.string().optional(),
      }),
    },
  )
  .post(
    "/",
    async ({ session, body }) => {
      await Promise.all(
        (body.files instanceof File ? [body.files] : body.files).map(
          async (f) =>
            await uploadFile({
              file: f,
              userId: session!.user.id,
              isImage: f.name.startsWith("image/"),
            }),
        ),
      );
    },
    {
      body: z.object({
        files: z.file().or(z.file().array()),
      }),
      auth: true,
    },
  )
  .delete("/:id", async ({ params }) => {
    await DeleteFile(params.id);

    return {
      success: true,
    };
  });

