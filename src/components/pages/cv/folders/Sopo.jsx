import React from "react";
import akamePfp from "./scarlet.jpg";

const Sopo = () => {
  return (
    <div className="w-full h-full flex items-center justify-center font-mono text-[#ff0033] p-4">

    
        {/* LEFT IMAGE SIDE */}
        <div className="w-1/2 flex items-center justify-center border-r border-[#ff0033]/30">
          <img
            src={akamePfp}
            alt="SOPØ"
            className="w-[70%] aspect-square object-cover rounded-md border border-[#ff0033] shadow-[0_0_20px_#ff0033]"
          />
        </div>

        {/* RIGHT INFO SIDE */}
        <div className="w-1/2 p-6 flex flex-col justify-center gap-4">

          <h1 className="text-2xl text-white tracking-widest">
            SOPØ GURGENIDZE
          </h1>
<p className="text-sm text-[#ff0033]/80 leading-relaxed">
  Full-Stack Developer / IT Support Enthusiast
</p>

<div className="text-xs text-[#ff0033]/70 space-y-2 mt-1">

  <p>→ STATUS: AVAILABLE FOR WORK</p>
  <p>→ LOCATION: TBILISI, GEORGIA</p>
  <p>→ EXPERIENCE: SELF-TAUGHT / PROJECT BASED</p>

</div>

<div className="text-xs text-white/60 space-y-2 mt-4">

  <p>• JAVASCRIPT / PYTHON</p>
  <p>• BASIC NETWORKING </p>
  <p>• LINUX / KALI BASICS</p>
  <p>• HARDWARE TROUBLESHOOTING</p>

</div>

<div className="mt-1 text-xs text-[#ff0033]/50 italic">
  “Focused on building clean UI systems and learning real-world IT infrastructure.”
</div>
 </div></div>
  );
};

export default Sopo;