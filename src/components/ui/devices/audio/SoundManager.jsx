import { useRef } from 'react';

// This function will manage sound playing
const useSound = () => {
  const audioRef = useRef({});

  // Load sound files
  const loadSound = (name, src) => {
    const audio = new Audio(src);
    audioRef.current[name] = audio;
  };

  // Play a sound
  const playSound = (name) => {
    if (audioRef.current[name]) {
      audioRef.current[name].play();
    }
  };

  // Initialize sound effects (you can add as many as needed)
  loadSound("terminalBeep", "/sounds/terminal_beep.mp3");
  loadSound("scannerStart", "/sounds/scanner_start.mp3");
  loadSound("typingEffect", "/sounds/typing_effect.mp3");
  loadSound("errorSound", "/sounds/error_sound.mp3");
  loadSound("successBeep", "/sounds/success_beep.mp3");

  return {
    playSound,
  };
};

export default useSound;
