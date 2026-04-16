import React, { createContext, useContext, useRef, useState } from "react";

const AudioContext = createContext();

export const useAudio = () => useContext(AudioContext);

export const AudioProvider = ({ children }) => {
  const audioRef = useRef(new Audio("/audio/Magic_Spells.mp3"));

  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = async () => {
    try {
      await audioRef.current.play();
      audioRef.current.loop = true;
      setIsPlaying(true);
    } catch (err) {
      console.error("Play blocked:", err);
    }
  };

  const pauseMusic = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) pauseMusic();
    else startMusic();
  };

  return (
    <AudioContext.Provider
      value={{
        audioRef,
        isPlaying,
        startMusic,
        pauseMusic,
        toggleMusic,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};