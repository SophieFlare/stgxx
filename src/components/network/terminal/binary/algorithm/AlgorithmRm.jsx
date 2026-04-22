import React, { useState } from "react";
import { levels } from "./data/lvls";
import LvlCenter from "./core/LvlCenter"; // 🔥 ADD THIS

const AlgorithmRm = ({ onClose }) => {
  const [hoverMsg, setHoverMsg] = useState("");
  const [activeNode, setActiveNode] = useState(null); // 🔥 MAIN STATE

  return (
    <div className="fixed inset-0 bg-black z-[9999] font-mono text-red-500">

      {/* HEADER */}
      <div className="flex justify-between px-4 py-2 border-b border-red-600">
        <span className="tracking-widest">
          Nmap.exe
        </span>

        <button
          onClick={onClose}
          className="text-red-400 hover:text-red-200"
        >
          ✕
        </button>
      </div>

      {/* MAIN MAP */}
      <div className="flex flex-col items-center justify-center h-full gap-10">

        {levels.map((level, i) => (
          <div key={i} className="flex flex-col items-center gap-3">

            {/* LVL LABEL */}
            <div className="text-red-400 tracking-[0.5em] text-xs opacity-80">
              {level.lvl}
            </div>

            {/* ROW */}
            <div className="flex gap-6 relative">

              {/* line */}
              <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-red-700 opacity-30" />

              {level.nodes.map((node, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoverMsg(node.msg)}
                  onMouseLeave={() => setHoverMsg("")}

                  // 🔥 CLICK CONNECTS TO LEVEL CENTER
                  onClick={() => setActiveNode(node.id)}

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

        {/* HOVER INFO */}
        <div className="mt-6 text-center text-xs text-red-400 opacity-80 max-w-md">
          {hoverMsg || "HOVER NODE TO ANALYZE SYSTEM BEHAVIOR"}
        </div>

      </div>

<LvlCenter
  activeNode={activeNode}
  setActiveNode={setActiveNode}
/>
    </div>
  );
};

export default AlgorithmRm;