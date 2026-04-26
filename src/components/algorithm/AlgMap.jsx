import React from "react";

const nodes = [
  { id: 1, x: 10, y: 60, label: "Start", desc: "Begin your journey" },
  { id: 2, x: 25, y: 40, label: "Task 1", desc: "Basic logic" },
  { id: 3, x: 40, y: 65, label: "Task 2", desc: "Conditionals" },
  { id: 4, x: 55, y: 35, label: "Task 3", desc: "Loops" },
  { id: 5, x: 70, y: 60, label: "Task 4", desc: "Arrays" },
  { id: 6, x: 82, y: 35, label: "Task 5", desc: "Objects" },
  { id: 7, x: 92, y: 55, label: "Task 6", desc: "Algorithms" },
  { id: 8, x: 96, y: 25, label: "Final", desc: "Final challenge" },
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

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center 
                 bg-[radial-gradient(circle_at_center,_#111,_#000)] overflow-hidden"
    >
      {/* 🌫 VIGNETTE */}
      <div className="absolute inset-0 pointer-events-none 
                      bg-[radial-gradient(circle,_transparent_40%,_black_100%)]" />

      {/* ❌ CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-[100000] 
                   bg-red-600/80 backdrop-blur px-3 py-1 rounded-lg 
                   text-white hover:bg-red-500 transition"
      >
        ✕
      </button>

      {/* 🗺 MAP */}
      <div className="relative w-full h-full">

        {/* ⚡ CONNECTION LINES */}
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
            {/* NODE */}
            <div className="relative flex items-center justify-center">

              {/* pulse effect */}
              <span
                className={`absolute rounded-full animate-ping ${
                  node.id === 8
                    ? "w-12 h-12 bg-white opacity-20"
                    : "w-10 h-10 bg-red-500 opacity-20"
                }`}
              />

              {/* core */}
              <div
                className={`rounded-full transition duration-300 ${
                  node.id === 8
                    ? "w-7 h-7 bg-white shadow-[0_0_25px_white]"
                    : "w-6 h-6 bg-red-500 shadow-[0_0_20px_red]"
                } 
                group-hover:scale-125 
                ${
                  node.id === 8
                    ? "group-hover:shadow-[0_0_40px_white]"
                    : "group-hover:shadow-[0_0_40px_red]"
                }`}
              />
            </div>

            {/* LABEL */}
            <span className="mt-2 text-white text-sm opacity-70 group-hover:opacity-100 transition">
              {node.label}
            </span>

            {/* 🧠 TOOLTIP */}
            <div className="absolute bottom-14 scale-0 group-hover:scale-100 transition-transform duration-200">
              <div className="bg-black/70 backdrop-blur border border-red-500/40 
                              text-white text-xs px-3 py-2 rounded-lg shadow-xl whitespace-nowrap">
                {node.desc}
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}