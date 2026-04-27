import React, { useState } from "react";
import { Link } from "react-router-dom";
const WindowsBar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [startOpen, setStartOpen] = useState(false);

  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = now.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });

  const navigate = (section) => {
    setStartOpen(false);

    // simple event-based navigation (you can replace with react-router later)
    window.dispatchEvent(new CustomEvent("navigate", { detail: section }));
  };

  return (
    <>
      {/* TASKBAR */}
      <div className="fixed bottom-0 left-0 w-full h-12 bg-black border-t border-[#ff0033] flex items-center font-mono text-[#ff0033] z-[9999]">

        {/* LEFT SIDE */}
        <div className="flex items-center h-full">

          {/* START BUTTON */}
          <div
            onClick={() => setStartOpen(!startOpen)}
            className="w-12 h-full flex items-center justify-center hover:bg-[#ff0033]/10 cursor-pointer relative"
          >
            ⊞

            {/* START MENU */}
            {startOpen && (
              <div className="absolute bottom-12 left-0 w-48 bg-black border border-[#ff0033]/40 shadow-[0_0_20px_#ff0033] text-sm">
                <div className="p-2 border-b border-[#ff0033]/30 text-xs opacity-70">
                  SYSTEM MENU
                </div>

               <div className="flex flex-col text-sm">

  {/* HOME */}
  <Link
    to="/home"
    onClick={() => setStartOpen(false)}
    className="px-3 py-2 flex items-center gap-2 text-[#ff0033] hover:bg-[#ff0033]/10 hover:text-white transition"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>
    </svg>
    HOME
  </Link>


  {/* IT PANEL */}
  <Link
    to="/it/itsupport"
    onClick={() => setStartOpen(false)}
    className="px-3 py-2 flex items-center gap-2 text-[#ff0033] hover:bg-[#ff0033]/10 hover:text-white transition"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M9 2h6v4H9zM4 6h16v14H4z"/>
      <path strokeWidth="2" d="M9 10h6v8H9z"/>
    </svg>
    IT PANEL
  </Link>

  {/* PROJECTS (NEW) */}
  <Link
    to="/pages/projectss"
    onClick={() => setStartOpen(false)}
    className="px-3 py-2 flex items-center gap-2 text-[#ff0033] hover:bg-[#ff0033]/10 hover:text-white transition"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M3 7h18M6 3h12M5 7l1 14h12l1-14"/>
    </svg>
    PROJECTS
  </Link>

  {/* CONTACT */}
  <Link
    to="/pages/contact"
    onClick={() => setStartOpen(false)}
    className="px-3 py-2 flex items-center gap-2 text-[#ff0033] hover:bg-[#ff0033]/10 hover:text-white transition"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M4 4h16v16H4z"/>
      <path strokeWidth="2" d="M4 6l8 6 8-6"/>
    </svg>
    CONTACT
  </Link>

  {/* TERMINAL (kept as system tool) */}
  <button
    onClick={() => {
      setStartOpen(false);
      window.dispatchEvent(new CustomEvent("navigate", { detail: "terminal" }));
    }}
    className="px-3 py-2 flex items-center gap-2 text-[#ff0033] hover:bg-[#ff0033]/10 hover:text-white transition text-left"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M4 4h16v16H4z"/>
      <path strokeWidth="2" d="M7 9l3 3-3 3"/>
      <path strokeWidth="2" d="M12 15h5"/>
    </svg>
    TERMINAL
  </button>

</div>
              </div>
            )}
          </div>

          {/* SEARCH ICON (SVG instead of emoji) */}
          <div
            onClick={() => setSearchOpen(true)}
            className="w-12 h-full flex items-center justify-center hover:bg-[#ff0033]/10 cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ff0033"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.65" y1="16.65" x2="21" y2="21" />
            </svg>
          </div>

        </div>

        {/* MIDDLE */}
        <div className="flex-1" />

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 pr-3 text-xs text-[#ff0033]/80">
          <span>ENG</span>
          <span>🌥</span>

          <div className="text-right leading-tight">
            <div>{time}</div>
            <div className="text-[10px] opacity-70">{date}</div>
          </div>
        </div>
      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <div className="fixed bottom-12 left-0 w-[420px] h-[500px] bg-black border border-[#ff0033]/40 shadow-[0_0_25px_#ff0033] z-[10000] font-mono">
          <div className="flex justify-between p-2 border-b border-[#ff0033]/30 text-[#ff0033]">
            <span>Search</span>
            <button onClick={() => setSearchOpen(false)}>✕</button>
          </div>

          <div className="p-3">
            <input
              autoFocus
              placeholder="Type here to search"
              className="w-full bg-black border border-[#ff0033]/30 px-2 py-1 text-[#ff0033] outline-none"
            />
          </div>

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