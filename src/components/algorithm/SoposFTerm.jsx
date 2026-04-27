import React from "react";

const SoposFTerm = ({ open, setOpen }) => {
  if (!open) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[999999999] w-[320px] h-[270px] bg-black border border-red-600 p-3 font-mono text-xs shadow-[0_0_25px_rgba(255,0,0,0.5)]">

      {/* HEADER */}
      <div className="text-[#ff0033] mb-2 tracking-widest flex justify-between items-center">
        <span>SOPO@TERMINAL.exe︎</span>
<span></span>
        <button
          onClick={() => setOpen(false)}
          className="text-red-500 hover:text-red-300"
        >
          ✕
        </button>
      </div>
<div>ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـﮩ٨ـﮩﮩ٨ـ</div>
    

      {/* LOG AREA */}
      <div className="opacity-80 space-y-1">

            <div>›[BOOT] initializing kali@linux...</div>
            <div>›[NETWORK] interface 127.0.0.1:443 bound</div>
            <div>›[SECURITY] TLS layer active</div>

            <div className="flex items-center">
              <span>
                ›[LISTENING]
              </span>
              <span className="ml-1 animate-pulse">▌</span>
            </div>

          </div>

    </div>
  );
};

export default SoposFTerm;