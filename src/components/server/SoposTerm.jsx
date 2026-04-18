import React, { useEffect, useRef } from "react";
import GlitchText from "../atoms/GlitchText";

const SoposTerm = ({ logs = [], onClose }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div
      className="
        fixed top-4 right-4 z-50 w-[320px]
        bg-black border border-red-600
        p-3 font-mono text-xs
        shadow-[0_0_25px_rgba(255,0,0,0.6)]
      "
    >
      {/* HEADER */}
      <div className="flex justify-between text-red-500 mb-2">
        <span className="text-white tracking-widest">
          SOPO_TERMINAL.exe
        </span>

        <button
          onClick={onClose}
          className="text-red-500 hover:text-white transition"
        >
          ✕
        </button>
      </div>

      {/* STATUS */}
      <div className="text-white text-[10px] mb-2 opacity-70 tracking-wider">
        [LISTENING] 127.0.0.1:8765
      </div>

      {/* LOGS */}
      <div className="h-48 overflow-y-auto space-y-1 text-red-500">
        {logs.length === 0 ? (
          <p className="text-white/50">
            waiting for connection...
          </p>
        ) : (
          logs.map((line, i) => (
            <p key={i}>
              <GlitchText>{line}</GlitchText>
            </p>
          ))
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default SoposTerm;