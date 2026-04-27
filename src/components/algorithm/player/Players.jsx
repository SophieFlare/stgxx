import React, { useState, useEffect } from "react";

const Players = ({ player }) => {
  const [playerText, setPlayerText] = useState("");
  const [sopoText, setSopoText] = useState("");

  const avatarMap = {
    male: "/player/malee.png",
    female: "/player/femaleeee.png",
  };

  const petMap = {
    drone: "/player/pets/dog.jpg",
    cat: "/player/pets/cat.jpg",
    wolf: "/player/pets/b.jpg",
  };

  // 🔥 SIMPLE DIALOGUE FLOW (you can expand later)
  useEffect(() => {
    setTimeout(() => setSopoText("...you finally arrived."), 800);
    setTimeout(() => setPlayerText("Who are you?"), 2000);
    setTimeout(() => setSopoText("I control this system."), 3500);
    setTimeout(() => setPlayerText("Then I’ll take it back."), 5000);
  }, []);

  if (!player) return null;

  return (
    <>
      {/* RIGHT SIDE — SOPO */}
      <div className="absolute bottom-0 right-0 z-[9999]">
        <div className="relative translate-x-[16%]">

          {/* 💬 SOPO DIALOGUE (TOP RIGHT) */}
        {setPlayerText && (
  <div className="
    absolute 
    -top-28 right-[15%]        /* 👉 moved ~5% to the right */
    max-w-[300px]             /* 👉 wider box */

    bg-black/90 border-2 border-red-500 
    text-red-400 text-sm      /* 👉 bigger text */

    font-mono p-5 rounded-xl  /* 👉 more padding */

    shadow-[0_0_30px_rgba(255,0,0,0.7)]
    animate-pulse
  ">
    {playerText}
  </div>
)}
          <img
            src={avatarMap[player.gender]}
            className="w-80 h-80 object-contain"
          />

          <img
            src={petMap[player.pet]}
            className="w-24 h-24 object-contain absolute bottom-0 left-0"
          />
        </div>
      </div>

      {/* LEFT SIDE — PLAYER */}
      <div className="absolute bottom-0 left-0 z-[9999]">
        <div className="relative -translate-x-[16%]">

          {/* 💬 PLAYER DIALOGUE (TOP LEFT) */}
          {setSopoText && (
            <div className="absolute -top-24 left-10 max-w-[220px] 
              bg-black/80 border border-blue-500 text-blue-400 
              text-xs font-mono p-3 rounded-lg
              shadow-[0_0_20px_rgba(0,150,255,0.6)] animate-pulse">
              {sopoText}
            </div>
          )}

          <img
            src="/player/sc_mirrored.png"
            className="w-80 h-80 object-contain"
          />

          <img
            src="/player/pets/kot.png"
            className="w-32 h-32 object-contain absolute bottom-0 right-0"
          />
        </div>
      </div>
    </>
  );
};

export default Players;