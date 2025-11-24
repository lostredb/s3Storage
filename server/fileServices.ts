import Elysia from "elysia";
import { DeleteFile, GetFileMetadata, s3, uploadFile } from "./files";
import { UploadSchema } from "./lib/zod-schemas";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { files } from "./db/schema";
import z from "zod";

export const fileRouter = new Elysia({
    prefix: '/files',
})
.get('/:id', async ({params, set}) => {
    const meta = await GetFileMetadata(params.id)

    if (!meta) {
        set.status = 404;
        return { error: "File not found" };
    }

    set.headers['Content-Type'] = meta.contentType
    set.headers['Content-Disposition'] = `attachment; filename="${encodeURIComponent(meta.filename)}"`

    const s3File = s3.file(meta.id)

    return new Response(s3File.stream(), {
        headers: {
            'Content-Type': meta.contentType,
            'Content-Disposition': `attachment; filename="${encodeURIComponent(meta.filename)}"`
        }
    })
})
.get('/:id/data', async ({params, set}) => {
    const meta = await GetFileMetadata(params.id);

    if (!meta) {
        set.status = 404
        return {
            error: "File not found"
        }
    }

    const s3File = s3.file(meta.id)

    return {
        contentType: meta.contentType,
        fileName: meta.filename,
        size: (await s3File.stat()).size
    }
})
.get('/', async ({query}) => {
    if (!query.ownerId) return [] 
    
    return await db.query.files.findMany({where: eq(files.ownerId, query.ownerId)})
}, {
    query: z.object({
        ownerId: z.string().optional()
    })
})
.post('/', async ({request}) => {
    const form = request.formData()

    const files = (await form).getAll('files') as File[]
    const userId = (await form).get('userId') as string

    const parsed = UploadSchema.safeParse({
        files,
        userId
    })

    if (!parsed.success) {
        return new Response(
            JSON.stringify({error: z.treeifyError(parsed.error)}),
            { status: 400 }
        )
    }

    const { files: valFiles, userId: valUID } = parsed.data

    const result = await Promise.all(
        valFiles.map(async (f) => (
            await uploadFile({
                file: f,
                userId: valUID,
                isImage: f.name.startsWith('image/')
            })
        ))
    )

    return { result }
})
.delete('/:id', async ({params}) => {
    await DeleteFile(params.id)

    return {
        success: true
    }
})