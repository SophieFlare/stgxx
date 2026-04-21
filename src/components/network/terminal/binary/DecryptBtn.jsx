import React from "react";

const DecryptBtn = ({ onClick, locked }) => {
  return (
    <div className="font-mono flex flex-col items-center">

      <button
        onClick={onClick}
        disabled={locked}
        className={`
          px-10 py-4
          border border-red-500
          tracking-widest
          transition-all duration-300

          ${
            locked
              ? "text-red-900 border-red-900 cursor-not-allowed opacity-50 blur-[0.5px]"
              : "text-red-400 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,0,0,0.8)]"
          }
        `}
      >
        DECRYPT NODE
      </button>

      <div className="text-center text-[10px] text-red-500 mt-2 opacity-60">
        HASH INTERFACE
      </div>

    </div>
  );
};

export default DecryptBtn;