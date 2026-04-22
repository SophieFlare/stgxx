import React, { useState } from "react";

const MESSAGES = [
  "ACCESS NODE STABILIZED.",
  "DATA EXTRACTION COMPLETE.",
  "SOPOS ENTRY VECTOR FOUND.",
  "TERMINAL AUTH METHOD DECRYPTED.",
  "FINAL PAYLOAD READY."
];

const FINAL = {
  command: "ssh sopo@terminal",
  password: "python80"
};

const NC = ({ onClose }) => {
  const [index, setIndex] = useState(0);
  const isLast = index === MESSAGES.length - 1;

  const next = () => {
    setIndex((p) => Math.min(p + 1, MESSAGES.length - 1));
  };

  const prev = () => {
    setIndex((p) => Math.max(p - 1, 0));
  };

  const handleTerminate = () => {
    if (!isLast) return;

    // 🔥 GLOBAL EVENT (this is the key)
    window.dispatchEvent(new Event("nc:terminated"));

    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center font-mono text-red-500">
      <div className="w-[560px] border border-red-700 bg-black p-6">

        {/* HEADER */}
        <div className="text-xs mb-4 flex justify-between text-red-400">
          <span>NETCAT://CORE ACCESS</span>
          <span className="animate-pulse">● LIVE</span>
        </div>

        {/* MESSAGE */}
        <div className="text-xl min-h-[120px] text-red-300">
          {MESSAGES[index]}
        </div>

        {/* NAV */}
        <div className="flex justify-between mt-6 border-t border-red-900 pt-3 text-sm">
          <button onClick={prev}>◀ PREV</button>
          <span className="opacity-60">
            {index + 1} / {MESSAGES.length}
          </span>
          <button onClick={next}>NEXT ▶</button>
        </div>

        {/* FINAL INFO */}
        {isLast && (
          <div className="mt-6 border border-red-800 p-3 text-sm bg-black/40">
            <div className="text-green-400">✔ {FINAL.command}</div>
            <div className="text-green-400">✔ {FINAL.password}</div>
          </div>
        )}

        {/* TERMINATE */}
        <button
          onClick={handleTerminate}
          disabled={!isLast}
          className={`mt-5 w-full py-2 border transition tracking-widest ${
            isLast
              ? "border-red-500 hover:bg-red-600 hover:text-black"
              : "border-red-900 opacity-40 cursor-not-allowed"
          }`}
        >
          TERMINATE SESSION
        </button>

      </div>
    </div>
  );
};

export default NC;