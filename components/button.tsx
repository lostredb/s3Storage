'use client'

import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, ReactNode } from "react"

interface ButtonInterface extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string,
    onClick?: () => void,
    children?: ReactNode,
    className?: string
}

export function Button({children, text='text', className, ...props}: ButtonInterface) {
    return (
        <button className={cn('flex gap-2 items-center cursor-pointer active:bg-[#0066FF] active:text-white px-3 py-1 rounded-lg transition-colors duration-200 ease-in-out', className)} {...props}>
            {children}
            <p>{text}</p>
        </button>
    )
}