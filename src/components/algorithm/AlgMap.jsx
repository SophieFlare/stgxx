import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PcBg from "./PcBg";

const nodes = [
  { id: 1, x: 5, y: 40, label: "START", desc: "Initialize system", instructions: ["▶ Begin journey", "▶ Create / customize player", "▶ Unlock map access"] },
  { id: 2, x: 20, y: 17, label: "BOOT", desc: "System boot", instructions: ["▶ Boot terminal", "▶ Learn basic commands", "▶ Prepare environment"] },
  { id: 3, x: 40, y: 65, label: "NMAP", desc: "Scan network", instructions: ["▶ Scan open ports", "▶ Find hidden service", "▶ Discover target IP"] },
  { id: 4, x: 45, y: 25, label: "PORTFOLIO", desc: "Build identity", instructions: ["▶ Create portfolio", "▶ Showcase skills", "▶ Unlock reputation"] },
  { id: 5, x: 60, y: 42, label: "HOME", desc: "Base system", instructions: ["▶ Access home system", "▶ Store data", "▶ Upgrade tools"] },
  { id: 6, x: 72, y: 25, label: "IT SUPPORT", desc: "Diagnostics", instructions: ["▶ Fix system issues", "▶ Analyze logs", "▶ Restore services"] },
  { id: 7, x: 92, y: 45, label: "CV", desc: "Career profile", instructions: ["▶ Build CV", "▶ Unlock job missions", "▶ Gain experience"] },
    { id: 9, x: 82, y: 35, label: "PROJECTS", desc: "Webs", instructions: ["▶ Build CV", "▶ Unlock job missions", "▶ Gain experience"] },
  
  { id: 8, x: 96, y: 15, label: "FINAL", desc: "Final challenge", instructions: ["▶ Full system breach", "▶ Combine all skills", "▶ Complete storyline"] },
];

const connections = [[1,2],[2,3],[3,4],[4,5],[5,6],[5,7],[7,8],[6,8],[5,9],[8,9]];




export default function AlgMap({ onClose }) {
  const navigate = useNavigate();

  const getNode = (id) => nodes.find((n) => n.id === id);

  const player = JSON.parse(localStorage.getItem("player") || "null");

  const avatarMap = {
    male: "/player/malee.png",
    female: "/player/femaleeee.png",
  };

  const petMap = {
    drone: "/player/pets/dog.jpg",
    cat: "/player/pets/cat.jpg",
    wolf: "/player/pets/b.jpg",
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.__gameNext) {
        window.__gameNext = false;
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    // 🔥 1. close Story if exists
    window.__closeStory?.();

    // 🔥 2. close AlgMap if it's overlay
    if (onClose) {
      onClose();
    }

    // 🔥 3. navigate ALWAYS
    setTimeout(() => {
      navigate("/loadingcore", { replace: true });
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex bg-black overflow-hidden">
<PcBg />
      {/* START BUTTON */}
{/* START BUTTON */}
<button
  onClick={handleStart}
  className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[100000]

  px-10 py-4

  text-[#ff0033] text-lg tracking-[0.3em] uppercase font-mono

  border border-[#ff0033]
  bg-black/60 backdrop-blur-md

  shadow-[0_0_20px_rgba(255,0,51,0.5)]
  hover:shadow-[0_0_35px_rgba(255,0,51,0.9)]

  hover:scale-110 active:scale-95
  transition-all duration-200

  rounded-md
"
>
  START
</button>

      {/* MAP */}
      <div className="relative w-full h-full">

        {/* LINES */}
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
                stroke="red"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="opacity-60 animate-pulse"
              />
            );
          })}
        </svg>

        {/* NODES */}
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

            {/* TOOLTIP */}
            <div className="absolute bottom-16 scale-0 group-hover:scale-100 
                opacity-0 group-hover:opacity-100
                transition-all duration-300 ease-out">

              <div className="relative px-4 py-3 rounded-lg 
                  bg-black/60 backdrop-blur-md
                  border border-red-500/20
                  shadow-[0_0_25px_rgba(255,0,0,0.25)]
                  overflow-hidden min-w-[190px]">

                <p className="text-zinc-400 text-[11px] mt-1 mb-2">
                  {node.desc}
                </p>

                <ul className="space-y-1">
                  {node.instructions.map((step, i) => (
                    <li key={i} className="text-[11px] text-zinc-300 hover:text-red-400">
                      {step}
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          </div>
        ))}

        {/* PLAYER */}
{player && (
  <div className="absolute bottom-0 right-0 z-[9999]">
    <div className="relative translate-x-[16%]">

      {/* PLAYER */}
      <img
        src={avatarMap[player.gender]}
        className="w-80 h-80 object-contain"
      />

      {/* PET (bottom-left of player) */}
      <img
        src={petMap[player.pet]}
        className="w-24 h-24 object-contain absolute bottom-0 left-0"
      />

    </div>
  </div>
)}

<div className="absolute bottom-0 left-0 z-[9999]">
  <div className="relative -translate-x-[16%]">

    {/* PLAYER */}
    <img
      src="/player/sc_mirrored.png"
      className="w-80 h-80 object-contain"
    />

    {/* PET (bottom-right of player) */}
    <img
      src="/player/pets/kot.png"
      className="w-32 h-32 object-contain absolute bottom-0 right-0"
    />

  </div>
</div>


 </div>
      {/* SCAN ANIMATION */}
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