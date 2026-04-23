import React, { useState } from "react";

const WindowsBar = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });

  return (
    <>
      {/* TASKBAR */}
      <div className="fixed bottom-0 left-0 w-full h-12 bg-black border-t border-[#ff0033] flex items-center font-mono text-[#ff0033] z-[9999]">

        {/* LEFT SIDE (START + SEARCH ICON ONLY) */}
        <div className="flex items-center h-full">

          {/* START */}
          <div className="w-12 h-full flex items-center justify-center hover:bg-[#ff0033]/10 cursor-pointer">
            ⊞
          </div>

          {/* SEARCH ICON (NOT BOX) */}
          <div
            onClick={() => setSearchOpen(true)}
            className="w-12 h-full flex items-center justify-center hover:bg-[#ff0033]/10 cursor-pointer"
          >
            🔍
          </div>

        </div>

        {/* MIDDLE (EMPTY LIKE WINDOWS DEFAULT) */}
        <div className="flex-1" />

        {/* RIGHT SIDE (SYSTEM TRAY) */}
        <div className="flex items-center gap-4 pr-3 text-xs text-[#ff0033]/80">

          <span>ENG</span>
          <span>🌥</span>

          {/* CLOCK */}
          <div className="text-right leading-tight">
            <div>{time}</div>
            <div className="text-[10px] opacity-70">{date}</div>
          </div>

        </div>
      </div>

      {/* WINDOWS 10 STYLE SEARCH PANEL */}
      {searchOpen && (
        <div
          className="fixed bottom-12 left-0 w-[420px] h-[500px] bg-black border border-[#ff0033]/40 shadow-[0_0_25px_#ff0033] z-[10000] font-mono"
        >
          {/* TOP BAR */}
          <div className="flex justify-between p-2 border-b border-[#ff0033]/30 text-[#ff0033]">
            <span>Search</span>
            <button onClick={() => setSearchOpen(false)}>✕</button>
          </div>

          {/* INPUT (REAL WINDOWS STYLE) */}
          <div className="p-3">
            <input
              autoFocus
              placeholder="Type here to search"
              className="w-full bg-black border border-[#ff0033]/30 px-2 py-1 text-[#ff0033] outline-none"
            />
          </div>

          {/* RESULTS AREA */}
          <div className="px-3 text-white/60 text-sm space-y-2">
            <div>📁 SOPØ</div>
            <div>📁 Skills</div>
            <div>📁 Certificates</div>
            <div>⚙ System Settings</div>
          </div>
        </div>
      )}
    </>
  );
};

export default WindowsBar;