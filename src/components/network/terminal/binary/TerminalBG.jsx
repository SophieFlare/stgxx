import React from "react";

const TerminalBG = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">

      {/* RED GRID / CUBE SCANLINES */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,0,0,0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,0,0,0.25) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* EXTRA HORIZONTAL SCANLINES (movement feel) */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,0,0,0.25) 0px, rgba(255,0,0,0.25) 1px, transparent 3px, transparent 6px)",
          animation: "scanMove 6s linear infinite",
        }}
      />

      {/* KEYFRAMES */}
      <style>{`
        @keyframes scanMove {
          0% { transform: translateY(0px); }
          100% { transform: translateY(40px); }
        }
      `}</style>

    </div>
  );
};

export default TerminalBG;