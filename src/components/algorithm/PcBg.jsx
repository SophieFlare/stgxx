import React from "react";

const PcBg = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">

      {/* BASE VOID DEPTH */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0a0a0a,#000,#000)]" />

      {/* CORE RED HEART BEAT GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,51,0.18),transparent_60%)] animate-pulse" />

      {/* GRID LAYER 1 (slow drift) */}
      <div className="absolute inset-0 opacity-[0.07] animate-[gridMove_20s_linear_infinite]
        bg-[linear-gradient(to_right,#ff0033_1px,transparent_1px),
            linear-gradient(to_bottom,#ff0033_1px,transparent_1px)]
        bg-[size:80px_80px]" />

      {/* GRID LAYER 2 (offset depth) */}
      <div className="absolute inset-0 opacity-[0.04] rotate-45
        bg-[linear-gradient(to_right,#ff0033_1px,transparent_1px),
            linear-gradient(to_bottom,#ff0033_1px,transparent_1px)]
        bg-[size:120px_120px]" />

      {/* SCAN BEAM (stronger) */}
      <div className="absolute inset-0 opacity-[0.1]
        bg-[linear-gradient(to_bottom,transparent,rgba(255,0,51,0.8),transparent)]
        animate-scan" />

      {/* DATA STREAKS */}
      <div className="absolute inset-0 opacity-[0.05]
        bg-[repeating-linear-gradient(135deg,transparent,transparent_30px,rgba(255,0,51,0.4)_31px)] animate-[streaks_8s_linear_infinite]" />

      {/* DIGITAL NOISE */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay bg-noise animate-flicker" />

      {/* EDGE DARKENING (focus center) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,black_90%)]" />

      {/* ANIMATIONS */}
      <style>
        {`
          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }

          @keyframes gridMove {
            0% { transform: translate(0,0); }
            100% { transform: translate(80px,80px); }
          }

          @keyframes streaks {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }

          @keyframes flicker {
            0%, 100% { opacity: 0.05; }
            50% { opacity: 0.08; }
          }

          .animate-scan {
            animation: scan 4s linear infinite;
          }

          .animate-flicker {
            animation: flicker 3s infinite;
          }

          .bg-noise {
            background-image: url("https://www.transparenttextures.com/patterns/asfalt-dark.png");
          }
        `}
      </style>

    </div>
  );
};

export default PcBg;