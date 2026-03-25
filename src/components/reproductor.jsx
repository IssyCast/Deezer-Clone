"use client"

import { useRef, useState, useEffect } from "react"
import { usePlayer } from "@/context/PlayerContext"

export default function Reproducir() {

  const { currentSong, songs, setCurrentSong } = usePlayer()

  const audioRef = useRef(null)
  const initializedRef = useRef(false)

  const [playing, setPlaying] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  // índice
  useEffect(() => {
    if (!currentSong || !songs) return

    const index = songs.findIndex(s => s.id === currentSong.id)
    setCurrentIndex(index)
  }, [currentSong, songs])

  // CONTROL ANTI DOBLE EJECUCIÓN
  useEffect(() => {
    if (!currentSong?.file || !audioRef.current) return

    const audio = audioRef.current


    if (initializedRef.current && audio.src.includes(currentSong.file)) {
      return
    }

    initializedRef.current = true

    audio.pause()
    audio.src = currentSong.file
    audio.load()

    audio.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))

  }, [currentSong])

  // cleanup
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // next
  const playNext = () => {
    if (!songs || songs.length === 0) return

    const nextIndex = currentIndex + 1

    if (nextIndex < songs.length) {
      const nextSong = songs[nextIndex]

      setCurrentSong({
        ...nextSong,
        file: nextSong.audio_url,
        artist: currentSong?.artist
      })
    }
  }

  const handleEnded = () => {
    playNext()
  }

  // toggle correcto
  const togglePlay = () => {
    if (!audioRef.current) return

    if (audioRef.current.paused) {
      audioRef.current.play()
      setPlaying(true)
    } else {
      audioRef.current.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#121216] text-white px-4 py-3 md:px-10 md:py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-0 border-t border-gray-800">

      <div>
        <p className="font-semibold text-sm md:text-base">
          {currentSong?.title || "Selecciona una canción"}
        </p>
        <p className="text-gray-400 text-xs md:text-sm">
          {currentSong?.artist || ""}
        </p>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-2 md:gap-4">
        <button
          onClick={togglePlay}
          className="bg-[#AD47FF] w-full md:w-auto px-0 md:px-4 py-2 rounded text-sm"
        >
          {playing ? "Pause" : "Play"}
        </button>

        <button
          onClick={playNext}
          className="bg-gray-700 w-full md:w-auto px-0 md:px-4 py-2 rounded text-sm"
        >
          Next
        </button>
      </div>

      <audio
        ref={audioRef}
        onEnded={handleEnded}
      />
    </div>
  )
}