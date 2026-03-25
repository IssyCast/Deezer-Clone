"use client"

import { createContext, useContext, useState } from "react"

const PlayerContext = createContext()

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null)
  const [songs, setSongs] = useState([])

  return (
    <PlayerContext.Provider value={{ currentSong, setCurrentSong, songs, setSongs }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  return useContext(PlayerContext)
}