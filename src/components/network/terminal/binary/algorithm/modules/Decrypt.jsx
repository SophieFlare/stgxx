import React, { useEffect, useState } from "react";

/* ---------------- HASH SYSTEM ---------------- */

const COMMAND = "ssh sopo@terminal";

const hash = (t) =>
  btoa(t.split("").reverse().join(""));

const decode = (h) =>
  atob(h).split("").reverse().join("");

const HASHED = hash(COMMAND);

/* ---------------- CHAOS ---------------- */

const CHAOS = "!@#$%^&*()_+=-<>?/[]{}|~░▒▓█0123456789abcdefghijklmnopqrstuvwxyz";

/* ---------------- COMPONENT ---------------- */

const Decrypt = ({ open, onClose, onUnlock }) => {
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!open) return;

    setProgress(0);
    setOutput("");
    setUnlocked(false);

    const real = decode(HASHED);

    let p = 0;

    const interval = setInterval(() => {
      p += 2.5;

      const revealCount = Math.floor((p / 100) * real.length);

      const mixed =
        real
          .slice(0, revealCount)
          .split("")
          .map((ch) =>
            Math.random() > 0.6
              ? CHAOS[Math.floor(Math.random() * CHAOS.length)]
              : ch
          )
          .join("") +
        CHAOS[Math.floor(Math.random() * CHAOS.length)].repeat(
          real.length - revealCount
        );

      setOutput(mixed);
      setProgress(p);

      if (p >= 100) {
        clearInterval(interval);
        setOutput(real);
        setProgress(100);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center font-mono">

      <div className="w-[460px] border border-red-500 bg-black p-6 shadow-[0_0_60px_rgba(255,0,0,0.6)]">

        {/* HEADER */}
        <div className="text-red-400 mb-3 tracking-widest animate-pulse">
          DECRYPTION ENGINE // LIVE STREAM
        </div>

        {/* PROGRESS */}
        <div className="w-full h-2 bg-red-950 mb-4 overflow-hidden">
          <div
            className="h-2 bg-red-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* OUTPUT */}
        <div className="text-red-300 text-sm min-h-[80px] leading-relaxed tracking-wider">
          {output}
          <span className="animate-pulse">▍</span>
        </div>

        {/* STATUS */}
        <div className="text-[10px] text-red-500 mt-3 opacity-70">
          entropy stream active • reconstructing packet memory • TCP sync unstable
        </div>

        {/* ACTIONS */}
        {progress === 100 && (
          <div className="flex gap-3 mt-4">

            <button
              onClick={() => {
                navigator.clipboard.writeText(COMMAND);
                setUnlocked(true);
                onUnlock?.();
              }}
              className="border border-red-500 px-3 py-1 text-red-400 hover:bg-red-500 hover:text-black transition"
            >
              COPY COMMAND
            </button>

            <button
              onClick={() => {
                if (!unlocked) return;
                onClose?.();
              }}
              className="border border-red-800 px-3 py-1 text-red-500 hover:bg-red-900 hover:text-white transition"
            >
              EXIT
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Decrypt;