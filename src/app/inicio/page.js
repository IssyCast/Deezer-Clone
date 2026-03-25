"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Reproducir from "@/components/reproductor"
import Logo from "../../components/logo"
import { supabase } from "@/utils/supabase/client"

export default function Dashboard() {

    const [artistas, setArtistas] = useState([])

    useEffect(() => {
        getArtistas()
    }, [])

    const getArtistas = async () => {
        const { data, error } = await supabase
            .from("artistas")
            .select("*")

        console.log("ARTISTAS:", data)
        console.log("ERROR:", error)

        if (!error) setArtistas(data)
    }

    return (

        <div className="min-h-screen bg-black text-white">

            {/* HEADER */}
            <div className="flex items-center justify-between px-10 py-4 border-b border-gray-700">

                <Logo size={180} />

                <h2 className="font-semibold">
                    Bienvenid@
                </h2>

            </div>

            <div className="p-10">

                {/* 🎤 ARTISTAS */}
                <h2 className="text-2xl mb-6">
                    Artistas
                </h2>

                {artistas.length === 0 ? (
                    <p>Cargando...</p>
                ) : (
                    <div className="grid grid-cols-3 gap-6 mb-10">

                        {artistas.map((artista) => (

                            <Link key={artista.id} href={`/artists/${artista.id}`}>

                                <div className="bg-[#18181C] p-4 rounded-lg hover:bg-[#232327] transition cursor-pointer">

                                    <img
                                        src={artista.image}
                                        className="w-full h-40 object-cover rounded mb-3"
                                    />

                                    <h3>{artista.name}</h3>

                                </div>

                            </Link>

                        ))}

                    </div>
                )}

                {/* ▶️ REPRODUCTOR */}
                <Reproducir/>

            </div>
        </div>

    )
}