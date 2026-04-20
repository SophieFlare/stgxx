import React from "react";

const SystemMonitorTab = ({ onOpen }) => {
  return (
    <div
      onClick={onOpen}
      className="fixed top-1/2 right-0 z-50 flex flex-col items-center justify-center 
      bg-[#2a0000]/40 hover:bg-[#3a0000]/60 
      text-[#ff0033] font-bold px-2 py-4 rounded-l-xl 
      border-l border-t border-b border-[#ff0033] 
      shadow-[0_0_12px_#ff0033] backdrop-blur-sm cursor-pointer"
    >
      <span className="rotate-90 uppercase tracking-wider text-[0.65rem] sm:text-[0.75rem] mb-3">
        SYSTEM
      </span>

      <span className="rotate-90 uppercase tracking-wider text-[0.65rem] sm:text-[0.75rem]">
        MONITOR
      </span>

      <div className="mt-2 w-2 h-2 border-t-2 border-r-2 border-[#ff0033] rotate-45" />
      <div className="mt-1 w-2 h-2 border-t-2 border-r-2 border-[#ff0033] rotate-45" />
    </div>
  );
};

export default SystemMonitorTab;