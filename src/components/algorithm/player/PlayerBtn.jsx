import React from "react";

const PlayerBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-2 right-[6%] -translate-x-1/2
        z-[999]
        px-4 py-2
        text-[#ff0033]
        font-mono text-5xl
      "
    >
      ⚡︎
    </button>
  );
};

export default PlayerBtn;