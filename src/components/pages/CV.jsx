import React, { useState } from "react";
import Navbar from "../layouts/Navbar";
import Ftr from "../layouts/Ftr";

const CV = ({ setMpt }) => {
  const [openCert, setOpenCert] = useState(false);

  return (
    <>
      <Navbar setMpt={setMpt} />

      <div className="pt-24 px-6 flex flex-col xl:flex-row gap-12 items-center xl:items-start bg-black text-[#ff0033]">

        {/* ================= LEFT SIDE ================= */}
        <div className="w-full xl:w-1/2 flex flex-col items-center gap-6">

          {/* PROFILE HERO */}
          <div className="relative">
            <img
              src="/assets/kl.jpg"
              alt="profile"
              className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-xl border border-[#ff0033] shadow-[0_0_40px_#ff0033]"
            />
            <div className="absolute inset-0 rounded-xl border border-[#ff0033] animate-pulse opacity-40" />

            {/* HUD TAG */}
            <div className="absolute top-2 left-2 text-[10px] font-mono text-[#ff0033]">
              ID: SOP0.CORE
            </div>
          </div>

          {/* CERT BUTTON */}
          <button
            onClick={() => setOpenCert(true)}
            className="
              border border-[#ff0033] px-5 py-2 text-sm font-mono tracking-widest
              hover:bg-[#ff0033] hover:text-black transition
              shadow-[0_0_20px_#ff0033]
            "
          >
            VIEW CERTIFICATE
          </button>

          {/* SYSTEM STATUS CARD */}
          <div className="w-full max-w-md border border-[#ff0033]/40 p-5 rounded-lg font-mono bg-black/40 backdrop-blur">

            <p className="text-white mb-3 tracking-widest">SYSTEM_STATUS</p>

            <div className="space-y-1 text-sm">
              <p className="flex justify-between">
                <span>Router</span>
                <span className="text-white">ONLINE</span>
              </p>

              <p className="flex justify-between">
                <span>LAN</span>
                <span className="text-white">ACTIVE</span>
              </p>

              <p className="flex justify-between">
                <span>WAN</span>
                <span className="text-[#ff0033]">CONNECTED</span>
              </p>

              <p className="flex justify-between">
                <span>NAT</span>
                <span className="text-white">ENABLED</span>
              </p>
            </div>
          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="w-full xl:w-1/2 font-mono text-[#ff0033] flex flex-col gap-6">

          {/* TITLE */}
          <h1 className="text-3xl text-white tracking-widest border-b border-[#ff0033]/30 pb-2">
            SYSTEM_PROFILE.CV
          </h1>

          {/* INFO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

            <div className="border border-[#ff0033]/30 p-3">
              <p className="text-white">FULL_NAME</p>
              <p>Sopo Gurgenidze</p>
            </div>

            <div className="border border-[#ff0033]/30 p-3">
              <p className="text-white">ROLE</p>
              <p>IT / Network Systems</p>
            </div>

            <div className="border border-[#ff0033]/30 p-3">
              <p className="text-white">LOCATION</p>
              <p>Tbilisi, Georgia</p>
            </div>

            <div className="border border-[#ff0033]/30 p-3">
              <p className="text-white">BIRTH_YEAR</p>
              <p>200X</p>
            </div>

            <div className="border border-[#ff0033]/30 p-3 col-span-2">
              <p className="text-white">EDUCATION</p>
              <p>Self-taught / Ongoing IT Studies</p>
            </div>

            <div className="border border-[#ff0033]/30 p-3 col-span-2">
              <p className="text-white">FOCUS</p>
              <p>Networking • Python • System Design • React UI Engineering</p>
            </div>

          </div>

          {/* SKILLS */}
          <div className="border border-[#ff0033]/30 p-4 text-sm">
            <p className="text-white mb-2 tracking-widest">SKILLS_MATRIX</p>
            <p>• TCP/IP Networking & Routing</p>
            <p>• Python Socket Programming</p>
            <p>• React / UI Systems</p>
            <p>• Linux / System Administration</p>
          </div>

          {/* PROJECTS */}
          <div className="border border-[#ff0033]/30 p-4 text-sm">
            <p className="text-white mb-2 tracking-widest">PROJECTS</p>

            <p className="text-[#ff0033]">Mini ISP Router Simulator</p>
            <p className="text-xs text-gray-400 mb-2">
              TCP routing + NAT + LAN/WAN simulation engine.
            </p>

            <p className="text-[#ff0033]">Network Monitoring UI</p>
            <p className="text-xs text-gray-400">
              React-based system visualization dashboard.
            </p>
          </div>

          {/* TERMINAL */}
          <div className="bg-black border border-[#ff0033]/30 p-3 text-xs text-white">
            <p>$ whoami</p>
            <p>network_enthusiast</p>
            <p>$ status</p>
            <p>learning... building... evolving...</p>
          </div>

          <p className="text-sm">
            <span className="text-white">STATUS:</span> ACTIVE / LEARNING / BUILDING
          </p>

        </div>
      </div>

      {/* ================= CERTIFICATE MODAL ================= */}
      {openCert && (
        <div className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center">

          <div className="relative border border-[#ff0033] shadow-[0_0_40px_#ff0033] p-4 bg-black">

            <button
              onClick={() => setOpenCert(false)}
              className="absolute top-2 right-2 text-white hover:text-[#ff0033]"
            >
              ✕
            </button>

            <img
              src="/assets/fcc_certificate.jpg"
              alt="certificate"
              className="max-w-[600px] max-h-[80vh] object-contain"
            />

          </div>
        </div>
      )}

      <Ftr />
    </>
  );
};

export default CV;