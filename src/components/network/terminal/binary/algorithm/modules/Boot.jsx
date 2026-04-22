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

const Boot = ({ onClose, onSolved }) => {
  const [logs, setLogs] = useState([]);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // binary stream
    const binInterval = setInterval(() => {
      setLogs((prev) => [
        ...prev.slice(-12),
        generateBinary()
      ]);
    }, 80);

    // stage progression
    const stageInterval = setInterval(() => {
      setStage((s) => {
        if (s < stages.length - 1) return s + 1;
        clearInterval(stageInterval);
        return s;
      });
    }, 900);

    // progress bar
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);

          // 🔥 trigger SUCCESS after full boot
          setTimeout(() => {
            setSuccess(true);
            setReady(true);
          }, 400);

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

        {/* STATUS */}
        <div className="text-xs mb-3">
          {success ? (
            <span className="text-green-400 animate-pulse">
              ✔ SYSTEM READY — ACCESS GRANTED
            </span>
          ) : (
            <span className="opacity-60">
              INITIALIZING CORE MODULES...
            </span>
          )}
        </div>

        {/* ACTIONS */}
        {success && (
          <div className="flex gap-3">
            <button
              onClick={() => {
                onSolved?.();
              }}
              className="border border-green-500 px-4 py-2 hover:bg-green-500 hover:text-black transition"
            >
              ENTER SYSTEM
            </button>

            <button
              onClick={onClose}
              className="border border-green-800 px-4 py-2 hover:bg-green-900 hover:text-white"
            >
              CLOSE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Boot;