import React from "react";
import Navbar from "../layouts/Navbar";
import Ftr from "../layouts/Ftr";

const CV = ({ setMpt }) => {
  return (
    <>
      <Navbar setMpt={setMpt} />

      <div className="pt-24 px-6 flex flex-col xl:flex-row gap-10 items-center xl:items-start">

        {/* LEFT SIDE */}
        <div className="w-full xl:w-1/2 flex flex-col items-center gap-6">

          {/* PROFILE IMAGE */}
          <div className="relative">
            <img
              src="/assets/kl.jpg"
              alt="profile"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-xl border border-red-500 shadow-[0_0_25px_red]"
            />
            <div className="absolute inset-0 rounded-xl border border-red-500 animate-pulse opacity-40"></div>
          </div>

          {/* SYSTEM STATUS */}
          <div className="w-full max-w-md border border-red-500/40 p-4 rounded-lg text-sm font-mono text-red-400">
            <p className="text-white mb-2">SYSTEM_STATUS</p>

            <p>Router: <span className="text-white">ONLINE</span></p>
            <p>LAN: <span className="text-white">ACTIVE</span></p>
            <p>WAN: <span className="text-red">CONNECTED</span></p>
            <p>NAT: <span className="text-white">ENABLED</span></p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full xl:w-1/2 font-mono text-red-400 flex flex-col gap-6">

          <h1 className="text-2xl text-white tracking-widest">
            SYSTEM_PROFILE.CV
          </h1>

        {/* BASIC INFO */}
<div className="flex flex-col gap-2 text-sm">

  <p>
    <span className="text-white">FULL_NAME:</span> Sopo Gurgenidze
  </p>

  <p>
    <span className="text-white">ROLE:</span> IT / Network & Systems Enthusiast
  </p>

  <p>
    <span className="text-white">LOCATION:</span> Tbilisi, Georgia
  </p>

  <p>
    <span className="text-white">BIRTH_YEAR:</span> 200X
  </p>

  <p>
    <span className="text-white">EDUCATION:</span> Self-taught / Ongoing IT Studies
  </p>

  <p>
    <span className="text-white">FOCUS:</span> Networking • Python • System Design
  </p>

</div>

          <div className="border-t border-red-500/30"></div>

          {/* SKILLS */}
          <div className="text-sm">
            <p className="text-white mb-1">SKILLS:</p>
            <p>• Networking (TCP/IP, DNS, NAT, Routing)</p>
            <p>• Python (Socket Programming)</p>
            <p>• React / Frontend Systems</p>
            <p>• Linux / System Administration</p>
          </div>

          <div className="border-t border-red-500/30"></div>

          {/* PROJECTS (IMPORTANT) */}
          <div className="text-sm">
            <p className="text-white mb-1">PROJECTS:</p>

            <p className="text-red-300">Mini ISP Router Simulator</p>
            <p className="text-xs text-gray-400 mb-2">
              Built TCP server simulating routing table, NAT translation,
              LAN/WAN separation, and packet handling.
            </p>

            <p className="text-red-300">Network Monitoring UI</p>
            <p className="text-xs text-gray-400">
              React-based dashboard visualizing system/network state.
            </p>
          </div>

          <div className="border-t border-red-500/30"></div>

          {/* TERMINAL STYLE BLOCK */}
          <div className="bg-black border border-red-500/30 p-3 text-xs text-white rounded-md font-mono">
            <p>$ whoami</p>
            <p>network_enthusiast</p>
            <p>$ status</p>
            <p>learning... building... evolving...</p>
          </div>

          {/* STATUS */}
          <p className="text-sm">
            <span className="text-white">STATUS:</span> ACTIVE / LEARNING / BUILDING
          </p>

        </div>
      </div>

      <Ftr />
    </>
  );
};

export default CV;