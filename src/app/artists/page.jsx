"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/utils/supabase/client"

export default function ArtistsPage() {
  const [artistas, setArtistas] = useState(null)

  useEffect(() => {
    const getArtistas = async () => {
      const { data, error } = await supabase
        .from("artistas")
        .select("*")

      if (error) {
        console.error("Error cargando artistas:", error)
        setArtistas([])
      } else {
        setArtistas(data || [])
      }
    }

    getArtistas()
  }, [])

  if (artistas === null) {
    return <div className="text-white p-10">Cargando...</div>
  }

  if (!artistas || artistas.length === 0) {
    return <div className="text-white p-10">No hay artistas</div>
  }

  return (
    <div className="min-h-screen bg-black text-white w-full p-4 md:p-10 pb-32 md:pb-10">

      <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8 text-center md:text-left">
        Artistas
      </h1>

      <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6 w-full">

        {artistas.map((artista) => (

          <div key={artista.id} className="w-full flex flex-col">

            <Link href={`/artists/${artista.id}`} className="block w-full">

              <div className="bg-[#18181C] p-3 md:p-4 rounded-lg hover:bg-[#232327] transition cursor-pointer w-full">

                <div className="w-full h-40 overflow-hidden rounded-lg mb-2 md:mb-3 flex items-center justify-center">
                  {artista.image ? (
                    <img
                      src={artista.image}
                      alt={artista.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-700" />
                  )}
                </div>

                <h2 className="text-sm md:text-base text-center md:text-left">
                  {artista.name}
                </h2>

              </div>

            </Link>

          </div>

        ))}
      </div>
    </div>
  )
}