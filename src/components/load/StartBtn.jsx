import React from "react";

const StartBtn = ({ unlocked = false, started = false, onClick }) => {
  return (
    <button
      onClick={() => unlocked && !started && onClick?.()}
      disabled={!unlocked || started}
      className={`
        mt-6 px-5 py-3 border-2 rounded-lg font-mono transition-all
        ${
          unlocked
            ? "border-[#ff0b34] text-[#ff0033]  bg-[#1a0005] hover:scale-110"
            : "border-gray-700 text-gray-600 opacity-50 cursor-not-allowed"
        }
      `}
    >
      {!unlocked ? "LOCKED" : started ? "LOADING..." : "START:80"}
    </button>
  );
};

export default StartBtn;