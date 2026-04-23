import React from 'react'

const WindowsBar = () => {
   return (
    <div className="absolute bottom-0 left-0 w-full h-12 bg-black/70 border-t border-[#ff0033] flex items-center justify-between px-4 z-50">

      {/* LEFT */}
      <div className="flex items-center gap-3 text-[#ff0033] text-xs">
        ⊞ START
      </div>

      {/* CENTER */}
      <div className="flex items-center gap-2 text-white/60 text-xs">
        CV_DESKTOP.exe
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 text-[#ff0033] text-xs">
        SYS: ONLINE
      </div>

    </div>
  );
};

export default WindowsBar