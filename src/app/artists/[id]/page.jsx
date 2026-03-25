"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"
import { usePlayer } from "@/context/PlayerContext"

export default function ArtistPage() {

    const { id } = useParams()
    const router = useRouter()

    const [artist, setArtist] = useState(null)
    const [albums, setAlbums] = useState([])

    const { setCurrentSong, setSongs, songs } = usePlayer()

    useEffect(() => {
        if (!id) return
        getArtist()
        getAlbums()
        getSongs()
    }, [id])

    const getArtist = async () => {
        const { data } = await supabase
            .from("artistas")
            .select("*")
            .eq("id", Number(id))
            .single()
        setArtist(data)
    }

    const getAlbums = async () => {
        const { data } = await supabase
            .from("albums")
            .select("*")
            .eq("artist_id", Number(id))
        setAlbums(data)
    }

    const getSongs = async () => {
        const { data: albumsData } = await supabase
            .from("albums")
            .select("id")
            .eq("artist_id", Number(id))

        if (!albumsData) return setSongs([])

        const albumIds = albumsData.map(a => a.id)


        const { data, error } = await supabase //Canciones de album//
            .from("canciones")
            .select("*")
            .in("album_id", albumIds)

        if (error) {
            console.error(error)
            setSongs([])
        } else {
            setSongs(data || [])
        }
    }

    console.log("ALBUMS:", albums)
    console.log("SONGS:", songs)

    if (!artist) return <div className="text-white p-10">Cargando...</div>

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-10">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">

                <div className="md:col-span-1">

                    <button
                        onClick={() => router.back()}
                        className="mb-6 bg-[#18181C] px-4 py-2 rounded hover:bg-[#232327] transition w-full md:w-auto"
                    >
                        ← Volver
                    </button>

                    <div className="flex flex-col items-center md:items-start gap-4 mb-10 text-center md:text-left">

                        <div className="w-32 h-32 md:w-40 md:h-40 bg-black flex items-center justify-center rounded-lg">
                            {artist.image && (
                                <img
                                    src={artist.image}
                                    alt={artist.name}
                                    className="max-w-full max-h-full object-contain"
                                />
                            )}
                        </div>

                        <h1 className="text-xl md:text-2xl font-bold">
                            {artist.name}
                        </h1>

                    </div>

                    <h2 className="text-lg md:text-xl mb-4 text-center md:text-left">
                        Álbumes
                    </h2>

                    <div className="space-y-4">

                        {albums.map((album) => (

                            <div key={album.id} className="bg-[#18181C] p-3 rounded-lg">
                                <img
                                    src={album.cover}
                                    className="w-full h-28 md:h-32 object-contain mb-2 rounded"
                                />
                                <p className="text-sm md:text-base text-center md:text-left">
                                    {album.title}
                                </p>
                            </div>

                        ))}

                    </div>

                </div>

                <div className="md:col-span-2 flex flex-col">

                    <h2 className="text-xl md:text-2xl mb-2 text-center md:text-left">
                        Canciones
                    </h2>

                    <div className="bg-[#121216] rounded-lg p-2 md:p-4 h-[calc(100vh-260px)] md:h-[calc(100vh-220px)] overflow-y-auto pb-20 md:pb-4">

                        {songs?.map((song, index) => (
                            <div
                                key={song.id}
                                onClick={() =>
                                    setCurrentSong({
                                        ...song,
                                        file: song.audio_url,
                                        artist: artist.name
                                    })
                                }
                                className="flex items-center justify-between px-2 md:px-4 py-3 hover:bg-[#1E1E24] rounded cursor-pointer transition"
                            >

                                <div className="flex items-center gap-2 md:gap-4">

                                    <span className="text-gray-400 w-5 text-sm md:text-base">
                                        {index + 1}
                                    </span>

                                    <span className="text-sm md:text-base">
                                        {song.title}
                                    </span>
                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </div>
    )
}