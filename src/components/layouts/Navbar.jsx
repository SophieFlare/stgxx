// components/Navbar.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../../constants";
import GlitchText from "../atoms/GlitchText";
import sLogo from "/favicon.ico";
import { HomeSlider } from "../ui/buttons/HomeSlider";
import Menu from "../ui/buttons/Menu";
import TerminalOv from "../it/TerminalOv";

const Navbar = ({ setMpt }) => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [phoneFullScreen, setPhoneFullScreen] = useState(false);
  const [showHomeSlider, setShowHomeSlider] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  
  const lenisRef = useRef(null);

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="w-full fixed top-0 z-40 px-6 py-4 bg-[#0a0000]/40 backdrop-blur-md border-b border-[#ff003344] shadow-[0_0_12px_#ff003355]">
        <div className="flex justify-between items-center w-full">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3">
            <img src={sLogo} className="w-10 h-10" />
            <p className="text-[#ff0033] text-xl font-bold">
              <GlitchText>netcat</GlitchText>
            </p>
          </Link>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4 ml-auto relative">

            {/* ================= HS NODE ================= */}
            <div className="relative group">
              <button
                onClick={() => setShowHomeSlider(!showHomeSlider)}
                className="w-12 h-12 flex items-center justify-center
                           bg-[#2a0000] rounded-full
                           border border-[#ff0033]
                           shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
                           hover:shadow-[0_0_15px_#ff0033,0_0_45px_#ff003388]
                           hover:scale-110 transition-all duration-300"
              >
                {/* SVG GRID / NODE ICON */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"
                        stroke="#ff0033" strokeWidth="2" />
                </svg>
              </button>

              <span className="absolute left-1/2 -translate-x-1/2 top-14 
                               text-[10px] text-[#ff0033] opacity-0 
                               group-hover:opacity-100 transition-all">
                Home Slider
              </span>

              {showHomeSlider && (
                <div className="absolute top-1/2 -translate-y-1/2 right-full mr-4 z-30">
                  <HomeSlider lenis={lenisRef} />
                </div>
              )}
            </div>

<button
  onClick={() => setMpt(prev => !prev)}
  className="relative group w-12 h-12 flex items-center justify-center
             bg-[#2a0000] rounded-full
             border border-[#ff0033]
             shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
             hover:shadow-[0_0_15px_#ff0033,0_0_45px_#ff003388]
             hover:scale-110 transition-all duration-300"
>

  {/* MUSIC SVG ICON */}
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 0V6l10-2v10"
      stroke="#ff0033"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="19" cy="16" r="2" stroke="#ff0033" strokeWidth="2" />
  </svg>

  {/* HOVER TEXT */}
  <span className="absolute left-1/2 -translate-x-1/2 top-14 
                   text-[10px] text-[#ff0033] opacity-0 
                   group-hover:opacity-100 transition-all">
    MP3 Player
  </span>

</button>
            {/* ================= IT NODE ================= */}
            <Link
              to="/it/itSupport"
              className="relative group w-12 h-12 flex items-center justify-center
                         bg-[#2a0000] rounded-full
                         border border-[#ff0033]
                         shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
                         hover:shadow-[0_0_15px_#ff0033,0_0_45px_#ff003388]
                         hover:scale-110 transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l4 7H8l4-7zm0 20l-4-7h8l-4 7z"
                      stroke="#ff0033" strokeWidth="2" />
              </svg>

              <span className="absolute left-1/2 -translate-x-1/2 top-14 
                               text-[10px] text-[#ff0033] opacity-0 
                               group-hover:opacity-100">
                IT Support
              </span>
            </Link>

            {/* ================= CV NODE ================= */}
            <Link
              to="/pages/cv"
              className="relative group w-12 h-12 flex items-center justify-center
                         bg-[#2a0000] rounded-full
                         border border-[#ff0033]
                         shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
                         hover:shadow-[0_0_15px_#ff0033,0_0_45px_#ff003388]
                         hover:scale-110 transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 2h9l3 3v17H6V2z"
                      stroke="#ff0033" strokeWidth="2" />
              </svg>

              <span className="absolute left-1/2 -translate-x-1/2 top-14 
                               text-[10px] text-[#ff0033] opacity-0 
                               group-hover:opacity-100">
                CV
              </span>
            </Link>

            {/* ================= MENU NODE ================= */}
            <div className="relative group w-12 h-12 flex items-center justify-center
                            bg-[#2a0000] rounded-full
                            border border-[#ff0033]
                            shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
                            hover:shadow-[0_0_15px_#ff0033,0_0_45px_#ff003388]
                            hover:scale-110 transition-all duration-300">

              <Menu
                isOpen={toggle}
                setIsOpen={setToggle}
                navLinks={navLinks}
                setActive={setActive}
                setTerminalOpen={setTerminalOpen}
              />

              <span className="absolute left-1/2 -translate-x-1/2 top-14 
                               text-[10px] text-[#ff0033] opacity-0 
                               group-hover:opacity-100">
                Menu
              </span>
            </div>

          </div>
        </div>
      </nav>

      {/* TERMINAL OVERLAY */}
      {terminalOpen && (
        <TerminalOv onClose={() => setTerminalOpen(false)} />
        
      )}
     
    </>
  );
};

export default Navbar;