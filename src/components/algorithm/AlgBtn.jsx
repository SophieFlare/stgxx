import React from "react";

const AlgBtn = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-24 z-[9999]
                 bg-black border border-purple-500
                 text-purple-400 px-4 py-2 rounded-lg
                 hover:bg-purple-500 hover:text-black
                 transition shadow-lg"
    >
      alg.exe
    </button>
  );
};

export default AlgBtn;