// modules/Boot.jsx
import React from "react";

const Boot = ({ onClose, onSolved }) => {
  return (
    <div className="fixed inset-0 z-[9999] bg-black text-red-500 flex items-center justify-center font-mono">

      <div className="border border-red-500 p-6 w-[400px]">
        <div className="text-xs opacity-60 mb-2">
          SYSTEM BOOT SEQUENCE
        </div>

        <div className="text-sm mb-4">
          Kernel loaded... Memory check OK... Ready.
        </div>

        <button
          onClick={() => {
            onSolved?.();
            onClose();
          }}
          className="border border-red-500 px-4 py-2 hover:bg-red-600 hover:text-black"
        >
          CONTINUE
        </button>
      </div>

    </div>
  );
};

export default Boot;