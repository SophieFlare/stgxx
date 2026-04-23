import React, { useState } from "react";

const StartBtn = ({ unlocked = false, started = false, onClick }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative mt-6 inline-block z-50"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >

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
        {!unlocked ? "START:443" : started ? "LOADING..." : "START:443"}
      </button>

      {/* HOVER MESSAGE (NO TOOLTIP, JUST TEXT) */}
      {hover && (
        <div className="mt-2 text-[10px] font-mono text-center">
          {!unlocked && (
            <span className="text-gray-500">
              &gt; PORT LOCKED - ACCESS DENIED
            </span>
          )}

          {unlocked && !started && (
            <span className="text-[#ff0033]">
              &gt; OPEN PORT VIA TERMINAL
            </span>
          )}

          {started && (
            <span className="text-yellow-400">
              &gt; CONNECTING...
            </span>
          )}
        </div>
      )}

    </div>
  );
};

export default StartBtn;