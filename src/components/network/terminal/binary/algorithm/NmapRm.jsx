import React, { useEffect, useState } from "react";
import { levels } from "./data/lvls";
import LvlCenter from "./core/LvlCenter";
import NmapMsgBox from "./NmapMsgBox"; // (optional external use only)

const NmapRm = ({ onClose }) => {
  const [hoverMsg, setHoverMsg] = useState("");
  const [activeNode, setActiveNode] = useState(null);

  const [unlocked, setUnlocked] = useState(["boot"]);
  const [allUnlocked, setAllUnlocked] = useState(false);

  const [scanLine, setScanLine] = useState(0);
  const [ports, setPorts] = useState([]);

  /* ---------------- UNLOCK LOGIC ---------------- */
  const handleUnlock = (next) => {
    if (!next) return;

    setUnlocked((prev) =>
      prev.includes(next) ? prev : [...prev, next]
    );

    // FINAL NODE TRIGGERS GLOBAL STATE
    if (next === "netcat") {
      setAllUnlocked(true);
    }

    setActiveNode(null);
  };

  /* ---------------- FAKE NMAP SCANNER ---------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine((p) => (p > 100 ? 0 : p + 2));

      const port = Math.floor(Math.random() * 9000 + 20);
      const status = Math.random() > 0.5 ? "OPEN" : "FILTERED";

      setPorts((prev) => [
        `PORT ${port} → ${status}`,
        ...prev.slice(0, 6),
      ]);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-[9999] font-mono text-red-500 overflow-hidden">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(red_1px,transparent_1px),linear-gradient(90deg,red_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* SCAN LINE */}
      <div
        className="absolute left-0 w-full h-[2px] bg-red-500 opacity-30 blur-sm"
        style={{ top: `${scanLine}%` }}
      />

      {/* HEADER */}
      <div className="relative flex justify-between px-4 py-2 border-b border-red-600">
        <span className="tracking-widest">Nmap.exe</span>

        <button
          onClick={onClose}
          className="text-red-400 hover:text-red-200"
        >
          ✕
        </button>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex h-full">

        {/* LEFT HUD */}
        <div className="w-[220px] border-r border-red-900 p-3 text-[10px]">
          <div className="text-red-400 mb-2">// SCAN STATUS</div>

          {ports.map((p, i) => (
            <div key={i} className="opacity-70">
              {p}
            </div>
          ))}
        </div>

        {/* CENTER MAP */}
        <div className="flex-1 flex flex-col items-center justify-center gap-12">

          {levels.map((level, i) => (
            <div key={i} className="flex flex-col items-center gap-4">

              {/* LEVEL LABEL */}
              <div className="text-red-400 tracking-[0.5em] text-xs opacity-80">
                {level.lvl}
              </div>

              {/* NODE ROW */}
              <div className="flex gap-10 relative">

                {/* CONNECTING LINE */}
                <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-red-700 opacity-30" />

                {level.nodes.map((node, idx) => {
                  const isUnlocked =
                    allUnlocked || unlocked.includes(node.id);

                  const isActive = activeNode === node.id;

                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoverMsg(node.msg)}
                      onMouseLeave={() => setHoverMsg("")}
                      onClick={() =>
                        isUnlocked && setActiveNode(node.id)
                      }
                      className={`
                        relative z-10
                        w-32 h-32
                        flex items-center justify-center
                        text-[11px]
                        tracking-widest
                        text-center
                        transition-all duration-300 select-none

                        ${
                          isUnlocked
                            ? "border border-red-500 bg-black text-red-400 cursor-pointer hover:scale-110"
                            : "border border-red-900 bg-black opacity-30 text-red-900 cursor-not-allowed"
                        }

                        ${
                          isActive
                            ? "shadow-[0_0_35px_rgba(255,0,0,0.9)] scale-110"
                            : ""
                        }
                      `}
                    >
                      {node.name}

                      {!isUnlocked && (
                        <div className="absolute bottom-1 text-[8px]">
                          LOCKED
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* HOVER INFO */}
          <div className="text-center text-xs text-red-400 opacity-80 max-w-md">
            {hoverMsg || "SCANNING NETWORK..."}
          </div>
        </div>
      </div>

      {/* GLOBAL STATE BANNER */}
      {allUnlocked && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-green-400 text-xs tracking-widest animate-pulse">
          ROOT ACCESS GRANTED // ALL PORTS UNLOCKED
        </div>
      )}

      {/* LEVEL CONTROLLER */}
      <LvlCenter
        activeNode={activeNode}
        setActiveNode={setActiveNode}
        onUnlock={handleUnlock}
      />
    </div>
  );
};

export default NmapRm;