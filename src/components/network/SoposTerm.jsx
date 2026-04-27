import React, { useEffect, useState, useRef } from "react";
import { on } from "./terminal/eventBus";

const SoposTerm = ({ logs = [], open, setOpen }) => {
  const [internalLogs, setInternalLogs] = useState([]);
  const [tick, setTick] = useState(0);
  const bottomRef = useRef(null);

  // 🔥 CONNECTION EVENT
  useEffect(() => {
    const unsubscribe = on("CONNECT_SOPO", (data) => {
      setOpen(true);

      const sequence = [
        "›[INCOMING] connection detected",
        "›[ROUTE] source: " + data.from,
        "›[RESOLVE] mapping address...",
        "›[SOCKET] establishing secure channel",
        "›[HANDSHAKE] exchanging keys...",
        "›[AUTH] validated ✔",
        "›[LINK] connection established",
      ];

      sequence.forEach((line, i) => {
        setTimeout(() => {
          setInternalLogs((prev) => [...prev, line]);
        }, i * 500);
      });
    });

    return () => unsubscribe();
  }, [setOpen]);

  // 🔥 AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [internalLogs, logs]);

  // 🔥 IDLE ANIMATION TICK
  useEffect(() => {
    if (internalLogs.length > 0 || logs.length > 0) return;

    const t = setInterval(() => {
      setTick((v) => v + 1);
    }, 600);

    return () => clearInterval(t);
  }, [internalLogs.length, logs.length]);

  if (!open) return null;

  const allLogs = [...logs, ...internalLogs];

  return (
    <div className="fixed bottom-20 right-4 z-[999999] w-[320px] bg-black border border-red-600 p-3 font-mono text-xs shadow-[0_0_25px_rgba(255,0,0,0.5)]">

      {/* HEADER */}
      <div className="text-[#ff0033] mb-2 tracking-widest flex justify-between items-center">
        <span>SOPO@TERMINAL.exe︎</span>
<span></span>
        <button
          onClick={() => setOpen(false)}
          className="text-red-500 hover:text-red-300"
        >
          ✕
        </button>
      </div>
<div>ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ</div>
      {/* LOG AREA */}
      <div className="h-48 overflow-y-auto text-white space-y-1">

        {/* 🔥 IDLE STATE (REAL TERMINAL STYLE) */}
        {allLogs.length === 0 ? (
          <div className="opacity-80 space-y-1">

            <div>›[BOOT] initializing kali@linux...</div>
            <div>›[NETWORK] interface 127.0.0.1:443 bound</div>
            <div>›[SECURITY] TLS layer active</div>

            <div className="flex items-center">
              <span>
                ›[LISTENING]{'.'.repeat((tick % 3) + 1)}
              </span>
              <span className="ml-1 animate-pulse">▌</span>
            </div>

          </div>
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