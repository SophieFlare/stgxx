import React from "react";

const LockedBtn = ({ unlocked = false, onClick }) => {
  return (
    <button
      onClick={() => unlocked && onClick?.()}
      className={`px-16 py-12 text-sm font-mono tracking-widest border transition ${
        unlocked
          ? "text-blue-300 border-blue-500 hover:bg-blue-500 hover:text-black cursor-pointer"
          : "text-blue-900 border-blue-900 cursor-not-allowed"
      }`}
    >
      {unlocked ? "UNLOCKED" : "LOCKED"}
    </button>
  );
};

export default LockedBtn;