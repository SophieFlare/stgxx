import React from "react";

const SoposTerm = ({ logs = [], open, setOpen }) => {
  if (!open) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50 w-[320px] bg-black border border-red-600 p-3 font-mono text-xs shadow-[0_0_25px_rgba(255,0,0,0.5)]">
      
      {/* HEADER */}
      <div className="text-red-400 mb-2 tracking-widest flex justify-between items-center">
        <span>SOPO_TERMINAL.exe</span>

        <button
          onClick={() => setOpen(false)}
          className="text-red-500 hover:text-red-300"
        >
          ✕
        </button>
      </div>

      {/* LOGS */}
      <div className="h-48 overflow-y-auto text-red-500 space-y-1">
        {logs.length === 0 ? (
          <div className="opacity-50">system waiting...</div>
        ) : (
          logs.map((log, i) => <div key={i}>{log}</div>)
        )}
      </div>
    </div>
  );
};

export default SoposTerm;