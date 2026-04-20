import React from "react";

const Header = ({ onClose }) => {
  return (
    <div className="absolute top-0 left-0 w-full z-50">

      <div className="
        flex justify-between items-center
        px-4 py-2
        border-b border-red-600
        text-red-400 font-mono text-xs
        bg-black/70 backdrop-blur-sm
      ">

        <div className="tracking-widest flex gap-2 items-center">
          <span className="text-red-500 animate-pulse">●</span>
          SYSTEM_INFECTION.exe
        </div>

        <button
          onClick={onClose}
          className="
            border border-red-600 px-2
            hover:bg-red-600 hover:text-black
            transition
          "
        >
          x
        </button>

      </div>

    </div>
  );
};

export default Header;