import Elysia from "elysia";
import { auth } from "./auth/auth";
import { fileRouter } from "./fileServices";
import { ApiLogger } from "./errorvalidator";


export const App = new Elysia({
    name: 'app',
    prefix: '/api'
})
.onRequest((req) => {
    ApiLogger({
        request: req.request,
        path: req.request.url
    })
})
.onError((req) => {
    const url = new URL(req.request.url) 

    console.error('Inter Error', req.error)
    console.error('Stack Error', (req.error as any)?.Stack)
    ApiLogger({
        request: req.request,
        path: req.request.url,
        error: req.error,
        code: req.code
    })
})
.use(fileRouter)
.mount(auth.handler)
.derive({as: 'global'}, async ({request: { headers }}) => {
    return {
        session: auth.api.getSession({headers})
    }
})
.macro({auth: {
    async resolve({status, request: { headers }}) {
        const session = await auth.api.getSession({headers})
        if (!session) return status(401)
        return { session }
    }
}})
.get('/me', async ({session}) => {
    return session
})
