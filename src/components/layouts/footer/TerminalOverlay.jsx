import React from "react";

const TerminalOverlay = ({ show, onYes, onNo }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-[#ff0033] font-mono">

      {/* BOX */}
      <div className="border border-[#ff0033] p-10 w-[90%] max-w-4xl text-center shadow-[0_0_50px_rgba(255,0,51,0.5)] bg-black/90">

        {/* HEADER */}
        <p className="text-3xl tracking-widest mb-6 text-[#ff0033]">
          ┌─ SYSTEM TERMINAL ─────────┐
        </p>

        {/* MESSAGE */}
        <p className="text-2xl mb-10 text-white">
          │ Return to Lobby? [Y / N] │
        </p>

        {/* BUTTONS */}
        <div className="flex gap-10 justify-center">

          <button
            onClick={onYes}
            className="
              text-2xl
              border border-[#ff0033]
              px-10 py-3
              text-[#ff0033]
              hover:bg-[#ff0033]
              hover:text-black
              transition
              shadow-[0_0_20px_rgba(255,0,51,0.4)]
            "
          >
            Y
          </button>

          <button
            onClick={onNo}
            className="
              text-2xl
              border border-[#5a5a5a]
              px-10 py-3
              text-gray-300
              hover:bg-gray-800
              transition
            "
          >
            N
          </button>

        </div>

      </div>

    </div>
  );
};

export default TerminalOverlay;