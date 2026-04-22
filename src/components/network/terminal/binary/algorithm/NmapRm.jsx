import React, { useState } from "react";
import NmapCore from "./NmapCore";
import LvlCenter from "./core/LvlCenter";
import NmapMsgBoxx from "./NmapMsgBoxx";

const NmapRm = ({ onClose }) => {
  const [hoverMsg, setHoverMsg] = useState("");
  const [activeNode, setActiveNode] = useState(null);

  const [unlocked, setUnlocked] = useState(["boot"]);
  const [allUnlocked, setAllUnlocked] = useState(false);

  const handleUnlock = (next) => {
    if (!next) return;

    setUnlocked((prev) =>
      prev.includes(next) ? prev : [...prev, next]
    );

    if (next === "netcat") {
      setAllUnlocked(true);
    }

    setActiveNode(null);
  };

  return (
    <div className="fixed inset-0 bg-black z-[9999] font-mono text-red-500 overflow-hidden">

 

      {/* CORE SYSTEM */}
      <NmapCore
        unlocked={unlocked}
        allUnlocked={allUnlocked}
        activeNode={activeNode}
        setActiveNode={setActiveNode}
        setHoverMsg={setHoverMsg}
      />

      {/* EXIT */}
      <div className="absolute bottom-[26%] left-[1%] z-50">
        <button
          onClick={onClose}
          className="px-16 py-3 border border-red-500 text-red-400 tracking-[0.4em] text-sm hover:bg-red-600 hover:text-black"
        >
          EXIT
        </button>
      </div>/.

      {/* STATUS */}
      {allUnlocked && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-green-400 text-xs tracking-widest animate-pulse">
          ROOT ACCESS GRANTED
        </div>
      )}

      {/* MESSAGE */}
      <NmapMsgBoxx message={hoverMsg} />

      {/* CONTROLLER */}
      <LvlCenter
        activeNode={activeNode}
        setActiveNode={setActiveNode}
        onUnlock={handleUnlock}
      />
    </div>
  );
};

export default NmapRm;