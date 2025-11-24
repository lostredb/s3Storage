'use client'

import { authClient } from "../../authClient";
import Link from "next/link";
import { RxEyeOpen } from "react-icons/rx";
import { LuEyeClosed } from "react-icons/lu";
import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { logo } from "../../page";


export default function SignUpPage() {
    const [enabled, setEnabled] = useState<boolean>(false)
    
        const rt = useRouter()
        
        const {isPending} = authClient.useSession()
        
        const form = useForm({
            defaultValues: {
                name: '',
                email: '',
                password: ''
            },
            onSubmit: async ({ value }) => {
                await authClient.signUp.email(
                    {
                        name: value.name,
                        email: value.email,
                        password: value.password
                    },
                    {
                        onSuccess: () => {
                            rt.push('/')
                        },
                        onError: (e) => {
                            console.error(e.error.message)
                        }
                    }
                )
            }
        })
    
        if (isPending) {
            return (
                <div className="flex flex-1 justify-center items-center">
                    <p className="animate-pulse">Загрузка...</p>
                </div>
            )
        }
    
        const Field = form.Field
    
        return (
            <div className="flex w-full h-full container justify-center items-center">
                <div className="p-4 rounded-xl shadow-sm flex flex-col gap-6 items-center w-full max-w-70">
                    <Link href={'/'}>
                        {logo}
                    </Link>
                    <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                    className="flex flex-col gap-3 text-[12px] w-full"
                    >
                        <Field 
                        name="name"
                        children={(f) => (
                            <div className="flex flex-col gap-1">
                                <p>Имя</p>
                                <input
                                key={f.name}
                                type="text" 
                                placeholder="Введите имя"
                                value={f.state.value}
                                onChange={(e) => f.handleChange(e.target.value)}
                                onBlur={f.handleBlur}
                                className="outline rounded-sm px-3 py-1"
                                />
                            </div>
                        )}
                        />
                        <Field 
                        name="email"
                        children={(f) => (
                            <div className="flex flex-col gap-1">
                                <p>Электронная почта</p>
                                <input
                                key={f.name}
                                type="email" 
                                placeholder="Введите e-mail"
                                value={f.state.value}
                                onChange={(e) => f.handleChange(e.target.value)}
                                onBlur={f.handleBlur}
                                className="outline rounded-sm px-3 py-1"
                                />
                            </div>
                        )}
                        />
                        <Field 
                        name="password"
                        children={(f) => (
                            <div className="relative flex flex-col gap-1">
                                <p>Пароль</p>
                                <input
                                key={f.name}
                                type={enabled ? 'text' : 'password'} 
                                placeholder="Введите пароль"
                                value={f.state.value}
                                onChange={(e) => f.handleChange(e.target.value)}
                                onBlur={f.handleBlur}
                                className="outline rounded-sm px-3 py-1"
                                />
                                {enabled && (
                                    <button className="absolute right-3 bottom-1/7" onClick={() => setEnabled(!enabled)}>
                                        <LuEyeClosed/>
                                    </button>
                                )}
                                {!enabled && (
                                    <button className="absolute right-3 bottom-1/7" onClick={() => setEnabled(!enabled)}>
                                        <RxEyeOpen/>
                                    </button>
                                )}
                            </div>
                        )}
                        />
                        <button className="p-1 rounded-sm bg-[#0066FF] text-white text-center mt-4">
                            Войти
                        </button>
                    </form>
                    <div className="flex flex-col items-center gap-1">
                        <p className="text-[8px]">Есть аккаунт?</p>
                        <Link href="/signin" className="text-[8px] text-[#0066FF]">Зарегистрироваться</Link>
                    </div>
                </div>
            </div>
        )
}