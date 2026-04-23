import React, { useState } from "react";

const Mqtt = ({ locked = true }) => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-4 right-16 z-[9999] font-mono">
      <div className="relative flex flex-col items-end">

        {/* PANEL */}
        {open && !locked && (
          <div className="absolute bottom-full mb-2 w-[260px] border border-[#ff0033] bg-black/70 p-3 text-xs text-[#ff0033]/80 shadow-[0_0_20px_#ff0033]">
            
            <div className="flex justify-between text-[10px] mb-2">
              <span>MQTT://STREAM</span>
              <span className="animate-pulse">● LIVE</span>
            </div>

            <div className="space-y-1">
              <div>command: ssh sopo@terminal</div>
              <div>password: python80</div>
            </div>

          </div>
        )}

        {/* HOVER INFO WHEN LOCKED */}
        {locked && hovered && (
          <div className="absolute bottom-full mb-2 w-[160px] text-center text-[10px] text-[#ff0033]/70 bg-black/80 border border-[#ff0033] p-2">
            0 notifications
          </div>
        )}

        {/* BUTTON */}
        <button
          onClick={() => {
            if (locked) return;
            setOpen((p) => !p);
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`text-5xl transition ${
            locked
              ? "text-[#ff0033]/30 cursor-not-allowed"
              : "text-[#ff0033] hover:text-red-300"
          }`}
        >
          ✉
        </button>

      </div>
    </div>
  );
};

export default Mqtt;