import React from "react";
import { Link } from "react-router-dom";

export default function Ftr() {
  return (
 <footer className="
  w-full mt-24 font-mono
  text-[#ff0033]

  bg-black 
  border-t border-[#ff0033]/20

  shadow-[0_-10px_40px_rgba(255,0,51,0.25)]
">
      <div className="px-[6%] py-[5%]">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[6%]">

          {/* BRAND */}
          <div>
            <div className="text-[1.2vw] tracking-[0.4em] text-white mb-4">
              NETCAT SYSTEM
            </div>

            <p className="text-[1vw] opacity-60 leading-relaxed text-[#ff0033]">
              ACTIVE NODE INTERFACE<br />
              STATUS: ONLINE<br />
              CONNECTION: SECURE
            </p>
          </div>

          {/* NAV */}
          <div className="flex flex-col gap-3 text-[1.1vw]">

            <div className="text-[1.2vw] tracking-[0.3em] text-white mb-2">
              NAVIGATION
            </div>

            <Link className="text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/">
              / HOME
            </Link>
    <Link className="text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/pages/cv">
              / CV
            </Link>
            <Link className="text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/it/itsupport">
              / IT PANEL
            </Link>
   
            <Link className="text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/pages/projectss">
              / PROJECTS
            </Link>

            <Link className="text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/pages/contact">
              / CONTACT
            </Link>

          </div>

          {/* SYSTEM */}
          <div className="flex flex-col gap-3 text-[1.1vw]">

            <div className="text-[1.2vw] tracking-[0.3em] text-white mb-2">
              SYSTEM
            </div>

            <button className="text-left text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              TERMINAL
            </button>

            <button className="text-left text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              MP3 PLAYER
            </button>

            <button className="text-left text-[#ff0033] hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              NETWORK STATUS
            </button>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-10 flex justify-between text-[0.9vw] text-white/40 border-t border-[#ff0033]/10 pt-4">

          <div>© NETCAT 2026</div>
          <div className="text-[#ff0033]">SIGNAL: STABLE</div>

        </div>

      </div>
    </footer>
  );
}