import React, { useEffect, useState } from "react";

const generateBinary = () =>
  Array.from({ length: 80 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");

const stages = [
  "BIOS CHECK: CPU OK / RAM OK / GPU OK",
  "INITIALIZING KERNEL MODULES...",
  "MOUNTING FILE SYSTEM...",
  "STARTING NETWORK STACK...",
  "SYNCING MQTT CHANNEL :1883...",
  "ENCRYPTION LAYER READY",
  "SYSTEM ONLINE"
];

const Boot = ({ onClose, onNext }) => {
  const [logs, setLogs] = useState([]);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const binInterval = setInterval(() => {
      setLogs((prev) => [
        ...prev.slice(-12),
        generateBinary()
      ]);
    }, 80);

    const stageInterval = setInterval(() => {
      setStage((s) => {
        if (s < stages.length - 1) return s + 1;
        clearInterval(stageInterval);
        return s;
      });
    }, 900);

    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);

          setTimeout(() => {
            setSuccess(true);
          }, 300);

          return 100;
        }
        return p + 2;
      });
    }, 60);

    return () => {
      clearInterval(binInterval);
      clearInterval(stageInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-green-500 font-mono flex items-center justify-center overflow-hidden">

      <div className="w-[520px] border border-green-600 bg-black p-4 shadow-[0_0_40px_rgba(0,255,0,0.25)]">

        {/* HEADER */}
        <div className="text-xs opacity-60 mb-2 tracking-widest">
          SYSTEM BOOT SEQUENCE // CORE INITIALIZATION
        </div>

        {/* STAGE */}
        <div className="text-sm mb-2 text-green-300">
          {stages[stage]}
        </div>

        {/* PROGRESS */}
        <div className="w-full h-2 bg-green-950 mb-3 overflow-hidden">
          <div
            className="h-2 bg-green-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* BINARY STREAM */}
        <div className="h-[180px] overflow-hidden text-[10px] leading-3 opacity-80 mb-3">
          {logs.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>

        {/* STATUS (VISUAL ONLY) */}
        <div className="text-xs mb-3">
          <span
            className={`transition-all ${
              success
                ? "text-green-400 animate-pulse"
                : "opacity-60"
            }`}
          >
            {success
              ? "✔ SYSTEM READY — ACCESS GRANTED"
              : "INITIALIZING CORE MODULES..."}
          </span>
        </div>

    {/* ACTION BAR */}
<div className="flex justify-end">

  <button
    onClick={onNext}
    disabled={!success}
    className={`
      border px-4 py-2 transition
      ${success
        ? "border-green-500 hover:bg-green-500 hover:text-black"
        : "border-green-900 opacity-40 cursor-not-allowed"}
    `}
  >
    TLS:443 >>
  </button>

</div>
      </div>
    </div>
  );
};

export default Boot;