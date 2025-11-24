import { treaty } from "@elysiajs/eden";
import { App } from '../app'

export const { api } = treaty<typeof App>(process.env.HOST || 'localhost:3000', {fetch: {credentials: 'include'}})

export async function UploadFiles(files: File[], userId: string) {
    const form = new FormData()

    files.forEach((f) => form.append('files', f))
    form.append('userId', userId)

    const res = await fetch('/api/files', {
        method: 'POST',
        body: form,
        credentials: 'include'
    })

    return res
}