import React from "react";
import Navbar from "../layouts/Navbar";
import Ftr from "../layouts/Ftr";
const CV = ({ setMpt }) => {
  return (
    <>
      <Navbar setMpt={setMpt} />

      <div className="pt-24 px-6 flex flex-col xl:flex-row gap-10 items-center xl:items-start">

        {/* LEFT SIDE - IMAGE */}
        <div className="w-full xl:w-1/2 flex justify-center">
          <div className="relative">
            <img
              src="/assets/kl.jpg"
              alt="profile"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl border border-red-500 shadow-[0_0_25px_red]"
            />

            {/* glow frame */}
            <div className="absolute inset-0 rounded-xl border border-red-500 animate-pulse opacity-40"></div>
          </div>
        </div>

        {/* RIGHT SIDE - CV INFO */}
        <div className="w-full xl:w-1/2 font-mono text-red-400 flex flex-col gap-6">

          <h1 className="text-2xl text-white tracking-widest">
            SYSTEM_PROFILE.CV
          </h1>

          {/* INFO BLOCKS */}
          <div className="flex flex-col gap-3 text-sm">

            <p><span className="text-white">NAME:</span> Your Name</p>
            <p><span className="text-white">ROLE:</span> IT / Network Enthusiast</p>
            <p><span className="text-white">LOCATION:</span> Tbilisi, Georgia</p>

            <div className="border-t border-red-500/30 my-2"></div>

            <p><span className="text-white">SKILLS:</span></p>
            <p>• Networking (TCP/IP, DNS, SSH)</p>
            <p>• Python / React / Frontend Systems</p>
            <p>• System Administration</p>
            <p>• Cybersecurity Basics</p>

            <div className="border-t border-red-500/30 my-2"></div>

            <p><span className="text-white">EXPERIENCE:</span></p>
            <p>• Cyber café system admin</p>
            <p>• IT support & troubleshooting</p>
            <p>• Network setup & maintenance</p>

            <div className="border-t border-red-500/30 my-2"></div>

            <p><span className="text-white">STATUS:</span> ACTIVE / LEARNING / BUILDING</p>

          </div>
        </div>
      </div>
      <Ftr/>
    </>
  );
};

export default CV;