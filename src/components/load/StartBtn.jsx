import React, { useState } from "react";

const StartBtn = ({ unlocked = false, started = false, onClick }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative mt-6 inline-block z-50"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* TOOLTIP */}
      {hover && unlocked && !started && (
        <div
          className="
            absolute -top-10 left-1/2 -translate-x-1/2
            z-[99999]
            bg-black border border-[#ff0033] text-[#ff0033]
            text-[10px] font-mono px-2 py-1
            shadow-[0_0_15px_#ff0033]
            whitespace-nowrap
            pointer-events-none
          "
        >
          &gt; OPEN PORT VIA TERMINAL
        </div>
      )}

      {/* BUTTON */}
      <button
        onClick={() => unlocked && !started && onClick?.()}
        disabled={!unlocked || started}
        className={`
          px-5 py-3 border-2 rounded-lg font-mono transition-all
          ${
            unlocked
              ? "border-[#ff0b34] text-[#ff0033] bg-[#1a0005] hover:scale-110"
              : "border-gray-700 text-gray-600 opacity-50 cursor-not-allowed"
          }
        `}
      >
        {!unlocked ? "START" : started ? "LOADING..." : "START:443"}
      </button>
    </div>
  );
};

export default StartBtn;