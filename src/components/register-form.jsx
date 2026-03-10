"use client"

import toast from "react-hot-toast"
import { supabase } from "../utils/supabase/client"
import { useState } from "react"
import Logo from "./logo";
import Link from "next/link";

export default function RegisterForm() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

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

            console.log(data)
            toast.success("¡Usuario registrado exitosamente!")

        } catch (error) {
            toast.error("Ocurrió un error al registrarte", error)
            console.error(error)
        }
    }

    return (

        <>
            <div className="min-h-screen bg-black">
                <div className="p-6 border-b border-gray-400 bg-black mb-16">
                    <Logo size={150} />
                </div>

                <form
                    onSubmit={registrar}
                    className="flex flex-col items-center justify-center px-6 py-5 rounded-lg gap-4"
                >
                    <h1 className="font-['League Spartan'] font-black text-4xl text-white w-110 text-center">Introduce tu email</h1>

                    <div className="flex flex-col w-80">
                        <label className="mb-1 text-sm font-medium">Email</label>
                        <input
                            type="email"
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF] transition"
                        />
                    </div>

                    <div className="flex flex-col w-80">
                        <label className="mb-1 text-sm font-medium">Contraseña</label>
                        <input
                            type="password"
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-[#242326] hover:bg-[#2E2C30] text-white p-2 rounded border-none focus:outline-none focus:ring-2 focus:ring-[#AD47FF] transition"
                        />
                    </div>

                    <button className="bg-[#AD47FF] hover:bg-[#BB73FF] text-white px-4 py-2 rounded-lg w-80 transition">
                        Registrarme
                    </button>
                    <h4>Ya tienes una cuenta? <Link href="/auth/login" className="text-[#AD47FF]">Inicia sesión</Link></h4>
                </form>
            </div>
        </>
    )
}