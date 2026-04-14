import React from "react";
import GlitchText from "../../atoms/GlitchText";

const Menu = ({
  isOpen,
  setIsOpen,
  navLinks,
  setActive,
  handleScrollToSection,
}) => {
  return (
    <div className="relative">

      {/* MENU BUTTON */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="menu-dot w-12 h-12 rounded-full cursor-pointer
                   flex flex-col justify-center items-center gap-[4px]"
      >
        <span className="menu-line"></span>
        <span className="menu-line"></span>
        <span className="menu-line"></span>
      </div>

      {/* RIGHT-SIDE MENU */}
      {isOpen && (
        <div
          className="absolute top-[72px] right-0 w-64
                     bg-[#120303]
                     border border-[#ff003344]
                     shadow-[0_0_25px_#ff003355]
                     backdrop-blur-md
                     rounded-xl p-6 z-50"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((nav) => (
              <button
                key={nav.id}
                onClick={() => {
                  setIsOpen(false);
                  setActive(nav.title);
                  handleScrollToSection(nav.id);
                }}
                className="text-left text-[#ffccd5] text-lg font-mono
                           hover:text-[#ff0033] transition"
              >
                <GlitchText>{nav.title}</GlitchText>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STYLES */}
      <style>{`
        /* MENU BUTTON */
        .menu-dot {
          background: #8b0000;
          box-shadow: 0 0 12px #ff0033;
          transition: 0.2s ease;
        }

        .menu-dot:hover {
          transform: scale(1.1);
          box-shadow: 0 0 18px #ff0033;
        }

        /* BURGER LINES */
        .menu-line {
          width: 55%;
          height: 3px;
          border-radius: 3px;
          background: #ff0033;
          box-shadow: 0 0 6px #ff0033;
        }
      `}</style>
    </div>
  );
};

export default Menu;