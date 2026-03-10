"use client"

import { supabase } from "../utils/supabase/client";
import { useState } from "react";
import Logo from "./logo";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const login = async (e) => {
        e.preventDefault()
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        console.log(data)
        if (error) {
            console.error(error)
        } else {
            router.push("/inicio")
        }
    }

    return (
        <>
            <div className="min-h-screen bg-black">
                <div className="p-6 border-b border-gray-400 bg-black mb-16">
                    <Logo size={150} />
                </div>

                <h1 className="font-['League Spartan'] font-black text-4xl text-white text-center">
                    Conectarse
                </h1>

                <form
                    onSubmit={login}
                    className="flex flex-col items-center justify-center px-6 py-5 rounded-lg gap-4"
                >
                    <div className="flex flex-col w-80">
                        <label className="mb-1 text-sm font-medium">Email</label>
                        <input
                            type="email"
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF]"
                        />
                    </div>

                    <div className="flex flex-col w-80 ">
                        <label className="mb-1 text-sm font-medium">Contraseña</label>
                        <input
                            type="password"
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF]"
                        />
                        <h4 className="text-right text-[#A19FA4]">He olvidado mi contraseña?</h4>
                    </div>

                    <button className="bg-[#AD47FF] hover:bg-[#BB73FF] text-white px-4 py-2 rounded-lg w-80 transition font-bold">
                        Iniciar sesion
                    </button>

                    <h4 className="text-[14px]">¿Todavía no tienes una cuenta Deezer?   <Link href="/auth/register" className="text-[#AD47FF]">Registro</Link></h4>
                </form>
            </div>
        </>
    )
}