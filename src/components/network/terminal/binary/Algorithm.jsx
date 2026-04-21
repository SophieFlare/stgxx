import React, { useState } from "react";

/* =========================
   🔘 BUTTON
========================= */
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
        ALGORITHM MAP
      </button>

      <div className="text-[10px] text-red-500 mt-1 opacity-60 text-center">
        SYSTEM FLOW MATRIX
      </div>
    </div>
  );
};

/* =========================
   🧠 ROADMAP DATA
========================= */
const levels = [
  {
    lvl: "LVL 1",
    nodes: [
      { name: "BOOT", msg: "System initialization sequence / kernel handshake" },
      { name: "DECRYPT", msg: "Cipher layer cracking / entropy reduction" },
    ],
  },
  {
    lvl: "LVL 2",
    nodes: [
      { name: "SSH :22", msg: "Secure tunnel negotiation / key exchange" },
      { name: "FIREWALL", msg: "Packet filtering bypass simulation active" },
    ],
  },
  {
    lvl: "LVL 3",
    nodes: [
      { name: "NETCAT", msg: "Raw socket injection / port binding control" },
      { name: "PUZZLE", msg: "Logic gate override / matrix resolution required" },
    ],
  },
];

/* =========================
   🧠 ROADMAP OVERLAY
========================= */
const AlgorithmRoadmap = ({ onClose }) => {
  const [hoverMsg, setHoverMsg] = useState("");

  return (
    <div className="fixed inset-0 bg-black z-[9999] font-mono text-red-500">

      {/* HEADER */}
      <div className="flex justify-between px-4 py-2 border-b border-red-600">
        <span className="tracking-widest">
          ALGORITHM_FLOW_MATRIX.exe
        </span>

        <button
          onClick={onClose}
          className="text-red-400 hover:text-red-200"
        >
          ✕
        </button>
      </div>

      {/* MAIN */}
      <div className="flex flex-col items-center justify-center h-full gap-10">

        {levels.map((level, i) => (
          <div key={i} className="flex flex-col items-center gap-3">

            {/* LVL LABEL */}
            <div className="text-red-400 tracking-[0.5em] text-xs opacity-80">
              {level.lvl}
            </div>

            {/* ROW */}
            <div className="flex gap-6 relative">

              {/* horizontal line */}
              <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-red-700 opacity-30" />

              {level.nodes.map((node, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoverMsg(node.msg)}
                  onMouseLeave={() => setHoverMsg("")}
                  className="
                    relative z-10
                    w-24 h-24
                    flex items-center justify-center
                    border border-red-500
                    text-[10px]
                    tracking-widest
                    text-center
                    bg-black
                    hover:scale-110
                    hover:shadow-[0_0_25px_rgba(255,0,0,0.8)]
                    transition-all
                    cursor-pointer
                  "
                >
                  {node.name}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* 🧾 HOVER OUTPUT PANEL */}
        <div className="mt-6 text-center text-xs text-red-400 opacity-80 max-w-md">
          {hoverMsg || "HOVER NODE TO ANALYZE SYSTEM BEHAVIOR"}
        </div>

      </div>
    </div>
  );
};

/* =========================
   ⚡ MAIN EXPORT
========================= */
const Algorithm = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AlgorithmBtn onOpen={() => setOpen(true)} />

      {open && <AlgorithmRoadmap onClose={() => setOpen(false)} />}
    </>
  );
};

export default Algorithm;