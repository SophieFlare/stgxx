import React from "react";

const TerminalBG = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

      {/* BASE */}
      <div className="absolute inset-0 bg-black" />

      {/* RADIAL RED GLOW */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,0,0,0.12), transparent 70%)",
        }}
      />

      {/* SCANLINES */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(255,0,0,0.2) 0px, rgba(255,0,0,0.2) 1px, transparent 2px, transparent 4px)",
        }}
      />

      {/* SLOW MOVING LIGHT SWEEP */}
      <div
        className="absolute inset-0 opacity-10 animate-[pulse_6s_ease-in-out_infinite]"
        style={{
          background:
            "linear-gradient(120deg, transparent, rgba(255,0,0,0.25), transparent)",
        }}
      />

      {/* VIGNETTE (edges darker = more cinematic) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle, transparent 60%, rgba(0,0,0,0.9))",
        }}
      />
    </div>
  );
};

export default TerminalBG;