import React, { useEffect, useState } from "react";

/* ---------------- HASH SYSTEM ---------------- */

const COMMAND = "ssh sopo@terminal";

const hash = (t) =>
  btoa(t.split("").reverse().join(""));

const decode = (h) =>
  atob(h).split("").reverse().join("");

const HASHED = hash(COMMAND);

/* ---------------- CHAOS CHARSET ---------------- */

const CHAOS = "!@#$%^&*()_+=-<>?/[]{}|~░▒▓█0123456789abcdefghijklmnopqrstuvwxyz";

/* ---------------- DEVICE ---------------- */

const DecryptSystem = ({ open, onClose, onUnlock }) => {
  const [progress, setProgress] = useState(0);
  const [output, setOutput] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!open) return;

    setProgress(0);
    setOutput("");
    setUnlocked(false);

    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 2.5;

        const real = decode(HASHED);
        const revealCount = Math.floor((next / 100) * real.length);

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

        if (next >= 100) {
          clearInterval(interval);
          setOutput(real);
          return 100;
        }

        return next;
      });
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

        {/* LIVE OUTPUT */}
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

            {/* COPY */}
            <button
              onClick={() => {
                navigator.clipboard.writeText("ssh sopo@terminal");
                setUnlocked(true);
                onUnlock?.();
                alert("SUCCESS: COMMAND COPIED");
              }}
              className="border border-red-500 px-3 py-1 text-red-400 hover:bg-red-500 hover:text-black transition"
            >
              COPY COMMAND
            </button>

            {/* EXIT */}
            <button
              onClick={() => {
                if (!unlocked) {
                  alert("COPY COMMAND FIRST");
                  return;
                }
                onClose();
              }}
              className="border border-red-800 px-3 py-1 text-red-500 hover:bg-red-900 hover:text-white transition"
            >
              EXIT SESSION
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default DecryptSystem;