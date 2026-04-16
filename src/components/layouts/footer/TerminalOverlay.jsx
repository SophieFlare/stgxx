import React from "react";

const TerminalOverlay = ({ show, onYes, onNo }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-[#ff004c] font-mono">

      {/* TERMINAL BOX */}
      <div className="border border-[#ff004c] p-10 w-[90%] max-w-4xl text-center shadow-[0_0_30px_#f13a68]">

        {/* HEADER */}
        <p className="text-3xl tracking-widest mb-6">
          ┌─ SYSTEM TERMINAL ─────────┐
        </p>

        {/* MESSAGE */}
        <p className="text-2xl mb-10">
          │ Return to Lobby? [Y / N] │
        </p>

        {/* BUTTONS */}
        <div className="flex gap-10 justify-center">
          <button
            onClick={onYes}
            className="text-2xl border border-[#ff004c] px-10 py-3 hover:bg-[#f13a68] hover:text-black transition"
          >
            Y
          </button>

          <button
            onClick={onNo}
            className="text-2xl border border-gray-500 px-10 py-3 hover:bg-gray-700 transition"
          >
            N
          </button>
        </div>

      </div>

    </div>
  );
};

export default TerminalOverlay;