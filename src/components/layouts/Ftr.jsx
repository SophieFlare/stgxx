import React from "react";
import { Link } from "react-router-dom";

export default function Ftr() {
  return (
    <footer className="w-full mt-24 font-mono text-red-500 bg-black/40 backdrop-blur-md border-t border-red-500/20">

      <div className="px-[6%] py-[5%]">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[6%]">

          {/* BRAND */}
          <div>
            <div className="text-[1.2vw] tracking-[0.4em] text-red-400 mb-4">
              NETCAT SYSTEM
            </div>

            <p className="text-[1vw] opacity-60 leading-relaxed">
              ACTIVE NODE INTERFACE<br />
              STATUS: ONLINE<br />
              CONNECTION: SECURE
            </p>
          </div>

          {/* NAV */}
          <div className="flex flex-col gap-3 text-[1.1vw]">

            <div className="text-[1.2vw] tracking-[0.3em] text-red-400 mb-2">
              NAVIGATION
            </div>

            <Link className="hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/">
              / HOME
            </Link>

            <Link className="hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/it/itsupport">
              / IT PANEL
            </Link>

            <Link className="hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/projects">
              / PROJECTS
            </Link>

            <Link className="hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200" to="/pages/contact">
              / CONTACT
            </Link>

          </div>

          {/* SYSTEM */}
          <div className="flex flex-col gap-3 text-[1.1vw]">

            <div className="text-[1.2vw] tracking-[0.3em] text-red-400 mb-2">
              SYSTEM
            </div>

            <button className="text-left hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              TERMINAL
            </button>

            <button className="text-left hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              MP3 PLAYER
            </button>

            <button className="text-left hover:text-white hover:scale-[1.03] transform-gpu transition-transform duration-200">
              NETWORK STATUS
            </button>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-10 flex justify-between text-[0.9vw] opacity-40 border-t border-red-500/10 pt-4">

          <div>© NETCAT 2026</div>
          <div>SIGNAL: STABLE</div>

        </div>

      </div>
    </footer>
  );
}