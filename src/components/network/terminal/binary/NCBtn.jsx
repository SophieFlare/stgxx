import React from "react";

const NCBtn = ({ unlocked, onOpen }) => {
  return (
    <div className="font-mono flex flex-col items-center">

      <button
        onClick={() => unlocked && onOpen?.()}
        className={`
          px-12 py-5 text-lg tracking-widest border transition-all duration-300
          ${
            unlocked
              ? "text-red-400 border-red-500 hover:scale-110 hover:shadow-[0_0_30px_rgba(255,0,0,0.8)] animate-pulse cursor-pointer"
              : "text-red-900 border-red-900 opacity-40 cursor-not-allowed"
          }
        `}
      >
        NETCAT
      </button>

      <div className="text-center text-[10px] text-red-500 mt-2 opacity-60">
        {unlocked ? "SYSTEM READY" : "LOCKED NODE"}
      </div>

    </div>
  );
};

export default NCBtn;