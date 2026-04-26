import React, { useState } from "react";

const Warning = ({ onAccept }) => {
 
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center text-[#ff0033] z-[999]">
      <div className="border border-[#ff0033] p-6 text-center">
        ⚠ This system contains flashing animations and glitch effects
        <br /><br />

        <button
          onClick={onAccept}
          className="mt-4 px-6 py-2 border border-[#ff0033] hover:bg-red-600 hover:text-black"
        >
          I UNDERSTAND
        </button>
      </div>
    </div>
  );
};

export default Warning;