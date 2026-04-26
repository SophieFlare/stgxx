import React from "react";

const MapBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-2 right-[10%] -translate-x-1/2
        z-[9999]
        px-4 py-2
        
        text-[#ff0033]
        font-mono text-5xl
       ">
    ✦
    </button>
  );
};

export default MapBtn;