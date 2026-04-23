import React, { useState } from "react";

const Mqtt = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-16 z-[9999] font-mono">

      {/* WRAPPER (important) */}
      <div className="relative flex flex-col items-end">

        {/* PANEL (now floats ABOVE) */}
        {open && (
          <div className="absolute bottom-full mb-2 w-[260px] border border-red-600 bg-black/70 p-3 text-xs text-red-300 shadow-[0_0_20px_rgba(255,0,0,0.3)]">

            {/* HEADER */}
            <div className="flex justify-between text-[10px] text-red-500 mb-2">
              <span>MQTT://STREAM</span>
              <span className="animate-pulse">● LIVE</span>
            </div>

            {/* MESSAGE */}
            <div className="space-y-1 opacity-90">
              <div>command: ssh sopo@terminal</div>
              <div>password: python80</div>
         
            </div>

          </div>
        )}

        {/* ICON BUTTON */}
        <button
          onClick={() => setOpen((p) => !p)}
          className="text-[#ff0033]  text-5xl hover:text-red-300 transition"
        >
          ✉
        </button>

      </div>
    </div>
  );
};

export default Mqtt;