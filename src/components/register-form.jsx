"use client"

import toast from "react-hot-toast"
import { supabase } from "../utils/supabase/client"
import { useState } from "react"
import Logo from "./logo";
import Link from "next/link";
import { useRouter } from "next/navigation"

export default function RegisterForm() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const registrar = async (e) => {
        e.preventDefault()

        if (email == '') {
            toast.error("Debes llenar este campo")
            return
        }

        try {
            let { data, error } = await supabase.auth.signUp({
                email,
                password,
            })

            if (error) {
                throw error
            }

            toast.success("¡Usuario registrado exitosamente!")
            router.push("/auth/login")

        } catch (error) {
            toast.error("Ocurrió un error al registrarte")
            console.error(error)
        }
    }

    return (
        <div className="min-h-screen bg-black">

            <div className="p-4 md:p-6 border-b border-gray-400 bg-black mb-10 md:mb-16 flex justify-center md:justify-start">
                <div className="block md:hidden">
                    <Logo size={120} />
                </div>
                <div className="hidden md:block">
                    <Logo size={150} />
                </div>
            </div>

            <form
                onSubmit={registrar}
                className="flex flex-col items-center justify-center px-4 md:px-6 py-5 rounded-lg gap-4"
            >

                <h1 className="font-['League Spartan'] font-black text-2xl md:text-4xl text-white w-full md:w-[440px] text-center">
                    Introduce tu email
                </h1>

                <div className="flex flex-col w-full max-w-xs md:w-80">
                    <label className="mb-1 text-sm font-medium">Email</label>
                    <input
                        type="email"
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF] transition"
                    />
                </div>

                <div className="flex flex-col w-full max-w-xs md:w-80">
                    <label className="mb-1 text-sm font-medium">Contraseña</label>
                    <input
                        type="password"
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF] transition"
                    />
                </div>

                <button className="bg-[#AD47FF] hover:bg-[#BB73FF] text-white py-2 rounded-lg w-full max-w-xs md:w-80 transition">
                    Registrarme
                </button>

                <h4 className="text-center text-sm md:text-base">
                    Ya tienes una cuenta?{" "}
                    <Link href="/auth/login" className="text-[#AD47FF]">
                        Inicia sesión
                    </Link>
                </h4>

            </form>
        </div>
    )
}