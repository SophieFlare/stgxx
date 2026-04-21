import React from "react";

const PuzzleBtn = ({ onOpen, locked = true }) => {
  return (
    <div className="absolute bottom-40 right-[2%] font-mono z-20">

      <button
        onClick={onOpen}
        disabled={locked}
        className={`
          px-10 py-4
          border border-red-500
          tracking-widest
          transition-all duration-300

          ${
            locked
              ? "text-red-900 border-red-900 opacity-50 cursor-not-allowed blur-[0.5px]"
              : "text-red-400 border-red-500 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,0,0,0.8)] animate-pulse"
          }
        `}
      >
        PUZZLE NODE
      </button>

      <div className="text-center text-[10px] text-red-500 mt-2 opacity-60">
        ENCRYPTION GATE / LOCKED
      </div>

    </div>
  );
};

export default PuzzleBtn;