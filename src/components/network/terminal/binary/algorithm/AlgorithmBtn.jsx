import React from "react";

const AlgorithmBtn = ({ onOpen }) => {
  return (
    <div className="fixed top-10 left-10 z-50 font-mono">
      <button
        onClick={onOpen}
        className="
          px-6 py-3
          border border-red-500
          text-red-400
          tracking-widest
          hover:scale-105
          hover:shadow-[0_0_20px_rgba(255,0,0,0.8)]
          transition
          animate-pulse
        "
      >
        Nmap
      </button>

      <div className="text-[10px] text-red-500 mt-1 opacity-60 text-center">
        SYSTEM FLOW MATRIX
      </div>
    </div>
  );
};

export default AlgorithmBtn;