import React, { useEffect, useState, useRef } from "react";
import { on } from "./terminal/eventBus";

const SoposTerm = ({ logs = [], open, setOpen }) => {
  const [internalLogs, setInternalLogs] = useState([]);
  const bottomRef = useRef(null);

  // 🔥 HANDLE CONNECTION EVENT (single clean listener)
useEffect(() => {
  const unsubscribe = on("CONNECT_SOPO", (data) => {
    setOpen(true);

    const sequence = [
      "[INCOMING CONNECTION]",
      `Source: ${data.from}`,
      "Resolving address...",
      "Establishing secure channel...",
      "Performing handshake...",
      "AUTH OK",
      "Link established ✔",
    ];

    sequence.forEach((line, i) => {
      setTimeout(() => {
        setInternalLogs((prev) => [...prev, line]);
      }, i * 500);
    });
  });

  // ✅ CLEANUP (this fixes duplicates)
  return () => unsubscribe();
}, [setOpen]);
  // 🔥 AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [internalLogs, logs]);

  if (!open) return null;

  const allLogs = [...logs, ...internalLogs];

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
        {allLogs.length === 0 ? (
          <div className="opacity-50">system waiting...</div>
        ) : (
          allLogs.map((log, i) => (
            <div key={i}>{log}</div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default SoposTerm;