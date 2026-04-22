import React from "react";

const NCBtn = ({ unlocked, onOpen }) => {
  return (
    <div className="font-mono flex flex-col items-center">

      {/* 🌐 OUTER ENERGY FIELD */}
      <div className="relative flex items-center justify-center">

        {unlocked && (
          <>
            {/* BIG PULSE FIELD */}
            <div className="absolute w-52 h-52 rounded-full border border-red-600 opacity-20 animate-ping" />
            <div className="absolute w-40 h-40 rounded-full border border-red-500 opacity-30 animate-pulse" />

            {/* ENERGY RING */}
            <div className="absolute w-36 h-36 rounded-full border border-red-400 opacity-20 blur-sm animate-pulse" />
          </>
        )}

        {/* ⚡ MAIN BUTTON CORE */}
        <button
          onClick={() => unlocked && onOpen?.()}
          className={`
            relative z-10

            px-16 py-7

            text-lg tracking-[0.5em] uppercase font-bold

            border-2

            transition-all duration-300

            overflow-hidden

            ${
              unlocked
                ? "text-red-300 border-red-500 bg-black/60 cursor-pointer hover:scale-110 hover:shadow-[0_0_60px_rgba(255,0,0,0.9)]"
                : "text-red-900 border-red-900 opacity-40 cursor-not-allowed"
            }
          `}
        >

          {/* 🌈 MOVING ENERGY STRIPE */}
          {unlocked && (
            <span className="absolute inset-0">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/20 to-transparent -translate-x-full animate-[slide_2.5s_linear_infinite]" />
            </span>
          )}

          {/* TEXT */}
          <span className="relative z-10">
            NETCAT
          </span>

        </button>

      </div>

      {/* 📡 STATUS */}
      <div className="text-center text-[10px] text-red-400 mt-3 tracking-[0.3em] opacity-80">
        {unlocked ? "⚡ CORE NODE ONLINE" : "NODE LOCKED / NO SIGNAL"}
      </div>

      {/* 🌐 CUSTOM ANIMATION */}
      <style>
        {`
          @keyframes slide {
            0% { transform: translateX(-120%); }
            100% { transform: translateX(120%); }
          }
        `}
      </style>

    </div>
  );
};

export default NCBtn;