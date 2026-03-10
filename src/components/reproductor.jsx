"use client"

import { useRef, useState } from "react"

export default function Reproducir() {

    const audioRef = useRef(null)
    const [playing, setPlaying] = useState(false)

    const togglePlay = () => {

        if (!audioRef.current) return

        if (playing) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }

        setPlaying(!playing)

    }

    return (

        <div className="fixed bottom-0 w-460 bg-[#121216] text-white px-10 py-4 flex items-center justify-around">

            <div>
                <p className="font-semibold">Canción</p>
                <p className="text-gray-400 text-sm">Artista</p>
            </div>


            <button
                onClick={togglePlay}
                className="bg-[#AD47FF] hover:bg-[#BB73FF] px-6 py-2 rounded-[10] font-semibold transition"
            >
                {playing ? "Pausar" : "Reproducir"}
            </button>

            <audio
                ref={audioRef}
                src="/canciones/prueba.mp3"
            />

        </div>

    )

}