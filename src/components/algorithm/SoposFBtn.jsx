import React from "react";

const SoposBtn = ({ setOpen }) => {
  return (
    <button
      onClick={() => setOpen(prev => !prev)}
      className="
        fixed bottom-4 right-4 z-[99999]
        text-[#ff0033] text-5xl
        drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]
        hover:scale-110
        transition-all duration-200
        animate-pulse
        bg-transparent
        border-none
        outline-none
        cursor-pointer
      "
    >
      𑄝
    </button>
  );
};


export default SoposBtn;