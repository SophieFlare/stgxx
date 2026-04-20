import React from "react";

const UserTBtn = ({ setOpen }) => {
  return (
    <button
      onClick={() => setOpen(true)}
      className="fixed bottom-4 left-4 z-50 text-[#ff0033] border border-[#ff0033] px-3 py-1 text-xs font-mono
      animate-pulse shadow-[0_0_10px_#ff0033] hover:shadow-[0_0_20px_#ff0033]"
    >
      USER TERMINAL
    </button>
  );
};

export default UserTBtn;