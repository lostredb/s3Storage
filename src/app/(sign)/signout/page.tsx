'use client'

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { authClient } from "../../authClient"

export default function SignOutPage() {
    const router = useRouter()

    useEffect(() => {
        authClient.signOut().then(() => {
            router.push('/')
        })
    })
}