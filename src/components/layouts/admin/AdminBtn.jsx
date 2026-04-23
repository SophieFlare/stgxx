import React from "react";

const AdminBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-4 left-1/2 -translate-x-1/2
        z-[9999]
        px-4 py-2
        border border-[#ff0033]
        text-[#ff0033]
        font-mono text-xs
        bg-black/70
        hover:bg-[#ff0033]/20
        shadow-[0_0_15px_#ff0033]
      "
    >
      ❤︎
    </button>
  );
};

export default AdminBtn;