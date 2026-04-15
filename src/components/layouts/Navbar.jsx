// components/Navbar.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../../constants";
import GlitchText from "../atoms/GlitchText";
import sLogo from "/favicon.ico";
import { HomeSlider } from "../ui/buttons/HomeSlider";
import Menu from "../ui/buttons/Menu";

const Navbar = () => {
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
          <Link
            to="/"
            onClick={() => {
              setActive("");
              setToggle(false);
              setPhoneFullScreen(false);
              window.scrollTo(0, 0);
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src={sLogo}
              alt="S Logo"
              className="w-10 h-10 object-contain group-hover:scale-105 transition"
            />
            <p className="text-[#ff0033] text-xl font-bold tracking-widest">
              <GlitchText>netcat</GlitchText>
            </p>
          </Link>

          {/* RIGHT SIDE — HS | CV | MENU | RADIAL */}
          <div className="flex items-center gap-4 ml-auto relative">

            {/* HS BUTTON */}
            <div className="relative">
              <button
                onClick={() => setShowHomeSlider(!showHomeSlider)}
                className="w-12 h-12 bg-[#8b0000] rounded-full shadow-[0_0_12px_#ff0033]
                           hover:scale-110 hover:shadow-[0_0_20px_#ff0033]
                           transition-all duration-300 font-bold text-white"
              >
                {showHomeSlider ? "X" : "HS"}
              </button>

              {/* HS SLIDER — OPENS TO THE LEFT */}
              {showHomeSlider && (
                <div className="absolute top-1/2 -translate-y-1/2 right-full mr-4 z-30">
                  <HomeSlider lenis={lenisRef} />
                </div>
              )}
            </div>

          {/* CV BUTTON — SAME DESIGN AS HS */}

<Link to="/it/itSupport"
  className="w-12 h-12 flex items-center justify-center bg-[#8b0000] rounded-full shadow-[0_0_12px_#bb86fc]
             hover:scale-110 hover:shadow-[0_0_20px_#ca3f3f]
             transition-all duration-300 font-bold text-white text-sm"
>
  IT
</Link>
<Link to="/pages/cv"
  className="w-12 h-12 flex items-center justify-center bg-[#8b0000] rounded-full shadow-[0_0_12px_#bb86fc]
             hover:scale-110 hover:shadow-[0_0_20px_#ca3f3f]
             transition-all duration-300 font-bold text-white text-sm"
>
  CV
</Link>

      <div className="w-12 h-12 flex items-center justify-center bg-[#8b0000] rounded-full shadow-[0_0_12px_#bb86fc]
              hover:shadow-[0_0_20px_#ca3f3f]
             transition-all duration-300 font-bold text-white text-sm">     
  <Menu
  isOpen={toggle}
  setIsOpen={setToggle}
  navLinks={navLinks}
  setActive={setActive}
  setTerminalOpen={setTerminalOpen}
/>
     </div>     

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;