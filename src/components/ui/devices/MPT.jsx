import { useEffect, useRef, useState } from "react";
import pixelHeart from '../pixel_heart.gif';
import { motion, AnimatePresence } from "framer-motion";

// Playlist
const tracks = [
  { title: "CourtshipDating", src: "/audio/CourtshipDating.mp3" },
  { title: "Magic Spells", src: "/audio/Magic_Spells.mp3" },
  { title: "plebania_rave", src: "/audio/PLEBANIA_RAVE.mp3" },
  { title: "KillVsMaim", src: "/audio/KillVsMaim.mp3" },
  { title: "Missing Textures", src: "/audio/Missing_Textures.mp3" },
  { title: "GHD", src: "/beat.mp4" },
];

const MPT = ({ open, onClose }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [volume, setVolume] = useState(0.5); // default volume

  // Sync isPlaying state and auto next track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => skipTrack("forward", true);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    // Only set src when track actually changes
    if (!audio.src.includes(tracks[currentTrackIndex].src)) {
      const currentTime = audio.currentTime;
      audio.src = tracks[currentTrackIndex].src;
      audio.currentTime = currentTime; // maintain position
      if (hasStarted && isPlaying) {
        audio.play().catch(console.error);
      }
    }

    // Set volume
    audio.volume = volume;

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentTrackIndex, hasStarted, isPlaying, volume]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!hasStarted) {
      setHasStarted(true);
      audio.play().catch(console.error);
      setIsPlaying(true);
      return;
    }

    if (audio.paused) audio.play().catch(console.error);
    else audio.pause();
  };

  const skipTrack = (direction, auto = false) => {
    let nextIndex = currentTrackIndex;
    if (direction === "forward") nextIndex = (currentTrackIndex + 1) % tracks.length;
    else if (direction === "back") nextIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;

    setCurrentTrackIndex(nextIndex);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
<motion.div
  className="fixed bottom-5 right-5 z-[99999999] flex items-center"
  initial={{ y: 120, opacity: 0 }}     // start below screen
  animate={{ y: 0, opacity: 1 }}       // slide up into corner
  exit={{ y: 120, opacity: 0 }}        // slide back down
  transition={{ type: "spring", stiffness: 160, damping: 20 }}
>



        {/* MUSIC PLAYER */}
        <div className="music-player-container relative">
          <div className="music-player p-4 bg-[#050008] rounded-xl shadow-xl flex flex-col items-center">
            {/* Pixel heart */}
            <div className="phone-screen mb-4 w-32 h-32 bg-[#1a0f2b] border-2 border-[#9a5bd9] rounded-xl flex justify-center items-center relative overflow-hidden shadow-[0_0_10px_#9a5bd9]">
              <img src={pixelHeart} alt="Pixel Heart" className="max-w-full max-h-full" />
              <div className="absolute w-full h-full pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-[#fa76e2] rounded-sm animate-ping opacity-70"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random()}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="music-controls flex justify-center items-center gap-6">
              <button
                className="w-12 h-12 flex justify-center items-center bg-[#915eff]/50 hover:bg-[#fa76e2]/70 rounded-full transition-all shadow-[0_0_5px_#915eff]"
                onClick={() => skipTrack("back")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14V5" />
                </svg>
              </button>

              <button
                className="w-16 h-14 flex justify-center items-center bg-[#785eff]/60 hover:bg-[#fa76e2]/80 rounded-full transition-all shadow-[0_0_10px_#915eff]"
                onClick={togglePlayPause}
              >
                {isPlaying ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-8 h-8">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-8 h-8">
                    <path d="M5 3v18l15-9L5 3z" />
                  </svg>
                )}
              </button>

              <button
                className="w-12 h-12 flex justify-center items-center bg-[#915eff]/50 hover:bg-[#fa76e2]/70 rounded-full transition-all shadow-[0_0_5px_#915eff]"
                onClick={() => skipTrack("forward")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 19V5" />
                </svg>
              </button>
            </div>

            {/* Audio */}
            <audio ref={audioRef} />
          </div>
        </div>

{/* VERTICAL VOLUME CONTROL */}
<div className="relative h-64 w-4 ml-4 flex flex-col justify-center items-center -mt-4">
  {/* Track background */}
  <div className="relative w-1 h-full bg-[#2a0033] rounded-full shadow-[0_0_6px_rgba(168,85,247,0.7)]">
    {/* Filled volume */}
    <div
      className="absolute bottom-0 w-full bg-[#fa76e2] rounded-full"
      style={{ height: `${volume * 100}%` }}
    />
    {/* Draggable knob */}
    <div
      className="absolute w-4 h-4 bg-[#fa76e2] rounded-full shadow-[0_0_6px_rgba(168,85,247,0.9)] left-1/2 -translate-x-1/2 cursor-pointer"
      style={{ bottom: `${volume * 100}%` }}
      onMouseDown={(e) => {
        e.preventDefault();
        const slider = e.currentTarget.parentNode;
        const onMouseMove = (ev) => {
          const rect = slider.getBoundingClientRect();
          let newVolume = 1 - (ev.clientY - rect.top) / rect.height;
          newVolume = Math.max(0, Math.min(1, newVolume));
          setVolume(newVolume);
          if (audioRef.current) audioRef.current.volume = newVolume;
        };
        const onMouseUp = () => {
          window.removeEventListener("mousemove", onMouseMove);
          window.removeEventListener("mouseup", onMouseUp);
        };
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
      }}
    />
  </div>
</div>





      </motion.div>
    </AnimatePresence>
  );
};

export default MPT;
