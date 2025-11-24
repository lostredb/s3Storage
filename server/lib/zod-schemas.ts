import z from "zod";


export const FileSchema = z.object({
    file: z.file(),
    isImage: z.boolean(),
    userId: z.string()
})

export const UploadSchema = z.object({
    files: z.file().array(),
    userId: z.string()
})

export const UserSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string()
})