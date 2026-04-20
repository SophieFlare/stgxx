import React from "react";

const SoposButton = ({ setOpen }) => {
  return (
    <button
      onClick={() => setOpen(true)}
      className="fixed bottom-4 right-4 z-50 
      w-14 h-14 rounded-full 
      bg-black border border-red-600 
      text-red-500 font-bold text-xs
      shadow-[0_0_15px_rgba(255,0,0,0.6)]
      hover:shadow-[0_0_25px_rgba(255,0,0,0.9)]
      hover:scale-110 transition-all duration-200
      animate-pulse"
    >
      𑄝
    </button>
  );
};

export default SoposButton;