import React from "react";
import { BsController } from "react-icons/bs";

const PuzzleBtn = ({ onOpen, locked = true }) => {
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-[160px] z-50 font-mono">

      <button
        onClick={() => !locked && onOpen?.()}
        disabled={locked}
        className={`
          flex items-center gap-2
          px-4 py-2
          tracking-widest text-xs
          transition-all duration-300

          ${
            locked
              ? "text-red-900 opacity-40 cursor-not-allowed"
              : "text-red-400 hover:text-red-200 hover:scale-105"
          }
        `}
      >
        <BsController size={18} className={locked ? "" : "animate-pulse"} />
        PUZZLE NODE
      </button>

      <div className="text-center text-[10px] text-red-500 mt-1 opacity-60">
        ENCRYPTION GATE
      </div>

    </div>
  );
};

export default PuzzleBtn;