import React, { useEffect, useState } from "react";

const NetCatTerminal = ({ open, onClose }) => {
  const [text, setText] = useState("");
  const [step, setStep] = useState(0);

  const lines = [
    "BOOTING NETCAT CORE...",
    "ESTABLISHING ROOT CHANNEL...",
    "ACCESSING NODE NETWORK...",
    "DECRYPTING PORTFOLIO LAYER...",
    "WELCOME OPERATOR"
  ];

  useEffect(() => {
    if (!open) return;

    let i = 0;
    const interval = setInterval(() => {
      setText((prev) => prev + "\n" + lines[i]);
      i++;

      if (i >= lines.length) {
        clearInterval(interval);
        setStep(1);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black text-red-400 font-mono p-6">

      {/* HEADER */}
      <div className="flex justify-between border-b border-red-600 pb-2">
        <span>NETCAT_ROOT_TERMINAL.exe</span>
        <button onClick={onClose}>✕</button>
      </div>

      {/* TERMINAL */}
      <div className="mt-6 whitespace-pre-line text-sm leading-6">
        {text}
      </div>

      {/* FINAL COMMAND */}
      {step === 1 && (
        <div className="mt-10">
          <div className="text-green-400 animate-pulse">
            SYSTEM UNLOCKED ✔
          </div>

          <div className="mt-4 border border-red-500 p-3 w-fit">
            ssh sopo@terminal
          </div>
        </div>
      )}

    </div>
  );
};

export default NetCatTerminal;