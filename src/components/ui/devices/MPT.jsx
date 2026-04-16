import { useEffect, useRef, useState } from "react";
import heart from '../heart.gif';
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
    className="fixed bottom-5 right-5 z-[99999999] flex items-end"
    initial={{ y: 120, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: 120, opacity: 0 }}
    transition={{ type: "spring", stiffness: 160, damping: 20 }}
  >

    {/* PLAYER */}
    <div className="music-player-container relative">
      <div className="music-player p-3 bg-[#050000] rounded-2xl shadow-[0_0_20px_#ff0033aa] flex flex-col items-center w-40">

        {/* SCREEN */}
        <div className="mb-3 w-24 h-24 bg-[#140000] border border-[#ff0033] rounded-lg flex justify-center items-center relative overflow-hidden shadow-[0_0_10px_#ff0033]">
          <img src={heart} className="max-w-full max-h-full opacity-90" />

          {/* glitch particles */}
          <div className="absolute w-full h-full pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-[2px] bg-[#ff0033] animate-ping opacity-70"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random()}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* CONTROLS (VERTICAL STACK) */}
        <div className="flex flex-row items-center gap-3">

          <button
            className="w-8 h-8 flex items-center justify-center bg-[#1a0000] border border-[#ff0033] rounded-full shadow-[0_0_8px_#ff0033] hover:scale-110"
            onClick={() => skipTrack("back")}
          >
            ◀
          </button>

          <button
            className="w-12 h-12 flex items-center justify-center bg-[#2a0000] border border-[#ff0033] rounded-full shadow-[0_0_12px_#ff0033] hover:scale-110"
            onClick={togglePlayPause}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <button
            className="w-8 h-8 flex items-center justify-center bg-[#1a0000] border border-[#ff0033] rounded-full shadow-[0_0_8px_#ff0033] hover:scale-110"
            onClick={() => skipTrack("forward")}
          >
            ▶
          </button>

        </div>

        <audio ref={audioRef} />
      </div>
    </div>

    {/* VOLUME (MATCHED STYLE) */}
    <div className="relative h-40 w-3 ml-3 flex items-end">
      <div className="relative w-full h-full bg-[#140000] border border-[#ff0033] rounded-full shadow-[0_0_10px_#ff0033]">

        {/* fill */}
        <div
          className="absolute bottom-0 w-full bg-[#ff0033]"
          style={{ height: `${volume * 100}%` }}
        />

        {/* knob */}
        <div
          className="absolute w-3 h-3 bg-[#ff0033] rounded-full left-1/2 -translate-x-1/2 cursor-pointer shadow-[0_0_8px_#ff0033]"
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
