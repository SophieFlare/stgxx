import React, { useEffect, useRef } from "react";
import GlitchText from "../atoms/GlitchText";

const SoposTerm = ({ logs = [] }) => {
  const bottomRef = useRef(null);

  // ✅ DEBUG: logs arriving?
  useEffect(() => {
    console.log("SOPO LOGS RENDER:", logs);
  }, [logs]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="fixed top-4 right-4 z-50 w-[320px] bg-black border border-red-600 p-3 font-mono text-xs shadow-[0_0_20px_rgba(255,0,0,0.4)]">

      <div className="text-white mb-2 tracking-widest">
        SOPO_TERMINAL.exe
      </div>

      <div className="h-48 overflow-y-auto text-red-500 space-y-1">
        {logs.length === 0 ? (
          <p className="text-white/50">waiting for connection...</p>
        ) : (
          logs.map((msg, i) => (
            <p key={i}>
              <GlitchText>{msg}</GlitchText>
            </p>
          ))
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default SoposTerm;