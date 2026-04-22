import React from "react";

const LockedBtn = ({ unlocked = false, onExit }) => {
  return (
    <div className="font-mono flex flex-col items-center">

      {/* BUTTON */}
      <button
        onClick={() => unlocked && onExit?.()}
        className={`
          px-16 py-7
          text-lg tracking-[0.5em] uppercase font-bold
          border-2 transition-all duration-300

          ${
            unlocked
              ? "text-red-300 border-red-500 bg-black/60 cursor-pointer hover:scale-105 hover:shadow-[0_0_60px_rgba(255,0,0,0.9)]"
              : "text-red-900 border-red-900 opacity-40 cursor-not-allowed"
          }
        `}
      >
        NETCAT
      </button>

      {/* STATUS */}
      <div className="text-center text-[10px] text-red-400 mt-3 tracking-[0.3em] opacity-80">
        {unlocked ? "⚡ CORE NODE ONLINE" : "NODE LOCKED / NO SIGNAL"}
      </div>

    </div>
  );
};

export default LockedBtn;