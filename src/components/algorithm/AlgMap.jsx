import React from "react";

const nodes = [
  {
    id: 1,
    x: 5,
    y: 40,
    label: "START",
    desc: "Initialize system",
    instructions: [
      "▶ Begin journey",
      "▶ Create / customize player",
      "▶ Unlock map access"
    ]
  },
  {
    id: 2,
    x: 20,
    y: 17,
    label: "BOOT",
    desc: "System boot",
    instructions: [
      "▶ Boot terminal",
      "▶ Learn basic commands",
      "▶ Prepare environment"
    ]
  },
  {
    id: 3,
    x: 40,
    y: 65,
    label: "NMAP",
    desc: "Scan network",
    instructions: [
      "▶ Scan open ports",
      "▶ Find hidden service",
      "▶ Discover target IP"
    ]
  },
  {
    id: 4,
    x: 55,
    y: 35,
    label: "PORTFOLIO",
    desc: "Build identity",
    instructions: [
      "▶ Create portfolio",
      "▶ Showcase skills",
      "▶ Unlock reputation"
    ]
  },
  {
    id: 5,
    x: 70,
    y: 60,
    label: "HOME",
    desc: "Base system",
    instructions: [
      "▶ Access home system",
      "▶ Store data",
      "▶ Upgrade tools"
    ]
  },
  {
    id: 6,
    x: 82,
    y: 35,
    label: "IT SUPPORT",
    desc: "Diagnostics",
    instructions: [
      "▶ Fix system issues",
      "▶ Analyze logs",
      "▶ Restore services"
    ]
  },
  {
    id: 7,
    x: 92,
    y: 55,
    label: "CV",
    desc: "Career profile",
    instructions: [
      "▶ Build CV",
      "▶ Unlock job missions",
      "▶ Gain experience"
    ]
  },
  {
    id: 8,
    x: 96,
    y: 25,
    label: "FINAL",
    desc: "Final challenge",
    instructions: [
      "▶ Full system breach",
      "▶ Combine all skills",
      "▶ Complete storyline"
    ]
  },
];

const connections = [
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
];

export default function AlgMap({ onClose }) {
  const getNode = (id) => nodes.find((n) => n.id === id);

  const player = JSON.parse(localStorage.getItem("player") || "null");

  const avatarMap = {
    male: "/player/male.jpg",
    female: "/player/femaleeee.png",
  };

  const petMap = {
    drone: "/player/pets/dog.jpg",
    cat: "/player/pets/cat.jpg",
    wolf: "/player/pets/b.jpg",
  };

  return (
    <div className="fixed inset-0 z-[99999] flex bg-black overflow-hidden">

      {/* 🧠 HACKER BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
<h1 className="absolute top-6 left-1/2 -translate-x-1/2 z-[10000]
               text-2xl tracking-widest text-red-500
               drop-shadow-[0_0_15px_red]">
  CYBER MAP
</h1>
        {/* base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0a0a0a,_#000)]" />

        {/* grid */}
        <div className="absolute inset-0 opacity-[0.07]
          bg-[linear-gradient(to_right,#ff0033_1px,transparent_1px),
              linear-gradient(to_bottom,#ff0033_1px,transparent_1px)]
          bg-[size:60px_60px]"
        />

        {/* scan line */}
        <div className="absolute inset-0 opacity-[0.05]
          bg-[linear-gradient(to_bottom,transparent,red,transparent)]
          animate-scan"
        />

        {/* diagonal lines */}
        <div className="absolute inset-0 opacity-[0.04]
          bg-[repeating-linear-gradient(135deg,transparent,transparent_40px,red_41px)]"
        />

        {/* glow pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,0,50,0.15),transparent_60%)] animate-pulse" />
      </div>

      {/* ❌ CLOSE */}
      <button
        onClick={onClose}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[100000]
           bg-red-600/80 px-6 py-2 rounded-lg
           text-white tracking-wide
           shadow-[0_0_20px_rgba(255,0,0,0.4)]
           hover:bg-red-500 hover:scale-105
           transition"
      >
        START:80
      </button>

      {/* 🗺 MAP */}
      <div className="relative w-full h-full">

        {/* ⚡ LINES */}
        <svg className="absolute w-full h-full pointer-events-none">
          {connections.map(([a, b], i) => {
            const n1 = getNode(a);
            const n2 = getNode(b);

            return (
              <line
                key={i}
                x1={`${n1.x}%`}
                y1={`${n1.y}%`}
                x2={`${n2.x}%`}
                y2={`${n2.y}%`}
                stroke={b === 8 ? "white" : "red"}
                strokeWidth="2"
                strokeDasharray="6 6"
                className="opacity-60 animate-pulse"
              />
            );
          })}
        </svg>

        {/* 🔴 NODES */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute flex flex-col items-center group cursor-pointer"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <span className="absolute w-10 h-10 bg-red-500 opacity-20 rounded-full animate-ping" />

            <div className="w-6 h-6 bg-red-500 rounded-full shadow-[0_0_20px_red] group-hover:scale-125 transition" />

            <span className="mt-2 text-white text-sm opacity-70 group-hover:opacity-100">
              {node.label}
            </span>

          <div className="absolute bottom-16 scale-0 group-hover:scale-100 
                opacity-0 group-hover:opacity-100
                transition-all duration-300 ease-out
                group-hover:-translate-y-1">

  <div className="relative px-4 py-3 rounded-lg 
                  bg-black/60 backdrop-blur-md
                  border border-red-500/20
                  shadow-[0_0_25px_rgba(255,0,0,0.25)]
                  overflow-hidden min-w-[190px]">

    {/* ⚡ SCAN LINE */}
    <div className="absolute inset-0 pointer-events-none 
                    bg-[linear-gradient(to_bottom,transparent,rgba(255,0,0,0.15),transparent)]
                    animate-[scan_4s_linear_infinite]" />

    {/* ⚡ GLITCH FLASH */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-20
                    bg-red-500 mix-blend-overlay animate-[glitch_0.4s_linear_2]" />

    {/* TITLE */}
  {/* 🧠 TITLE */}
<h1 className="absolute top-6 left-1/2 -translate-x-1/2 z-[10000]
               text-2xl tracking-[0.3em] text-red-500
               drop-shadow-[0_0_20px_red]">
  CYBER MAP
</h1>

    {/* DESCRIPTION */}
    <p className="text-zinc-400 text-[11px] mt-1 mb-2">
      {node.desc}
    </p>

    {/* INSTRUCTIONS */}
    <ul className="space-y-1">
      {node.instructions.map((step, i) => (
        <li
          key={i}
          className="text-[11px] text-zinc-300 
                     hover:text-red-400 transition duration-200"
        >
          {step}
        </li>
      ))}
    </ul>

  </div>
</div>
          </div>
        ))}

        {/* 👤 PLAYER HUD (RIGHT EDGE) */}
        {player && (
        <div className="absolute bottom-0 right-0 z-[9999] flex items-end gap-0">
            <img
              src={petMap[player.pet]}
              className="w-24 h-24 object-contain  translate-x-16"
            />

            <img
              src={avatarMap[player.gender]}
              className="w-80 h-80 object-contain translate-x-16"
            />
          </div>
        )}

        {/* 🧠 SOPOS HUD (LEFT EDGE) */}
        <div className="absolute bottom-0 left-0 z-[9999] flex items-end gap-3">

          <img
            src="/player/scarlet_mi.png"
            alt="sopo"
            className="w-80 h-80 object-contain -translate-x-16"
          />

          <img
            src="/player/pets/kot.jpg"
            className="w-24 h-24 object-contain -translate-x-6"
          />

        </div>

      </div>

      {/* 🔧 CUSTOM ANIMATION */}
      <style>
        {`
          @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
          .animate-scan {
            animation: scan 6s linear infinite;
          }
        `}
      </style>

    </div>
  );
}