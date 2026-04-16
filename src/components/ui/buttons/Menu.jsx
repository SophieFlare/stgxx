import React from "react";
import { Link } from "react-router-dom";

const Menu = ({
  isOpen,
  setIsOpen,
  navLinks,
  setActive,
  setTerminalOpen,
}) => {
  const handleClick = (nav) => {
    setIsOpen(false);
    setActive(nav.title);

    if (nav.type === "action" && nav.id === "terminal") {
      setTerminalOpen(true);
    }
  };

  return (
    <div className="relative z-50">

      {/* ================= MENU BUTTON ================= */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full cursor-pointer
                   flex flex-col justify-center items-center gap-[4px]
                   bg-[#2a0000] border border-[#ff0033]
                   shadow-[0_0_10px_#ff0033,0_0_25px_#ff003344]
                   hover:scale-110 transition-all duration-300"
      >
        <span className="w-5 h-[2px] bg-[#ff0033] rounded"></span>
        <span className="w-5 h-[2px] bg-[#ff0033] rounded"></span>
        <span className="w-5 h-[2px] bg-[#ff0033] rounded"></span>
      </div>

      {/* ================= DROPDOWN ================= */}
      {isOpen && (
        <div className="absolute top-[70px] right-0 w-40
                        bg-[#0b0000]/95 backdrop-blur-md
                        border border-[#ff003344]
                        rounded-2xl p-4
                        shadow-[0_0_25px_#ff003322]
                        animate-fade-in">

          {/* HEADER */}
          <div className="text-xs text-[#ff0033] tracking-widest mb-3 opacity-70">
            NAVIGATION NODE
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-2">

            {navLinks.map((nav) =>
              nav.type === "route" ? (
                <Link
                  key={nav.id}
                  to={nav.path}
                  onClick={() => handleClick(nav)}
                  className="px-3 py-2 rounded-lg text-sm text-white
                             hover:bg-[#ff003315]
                             hover:text-[#ff0033]
                             transition-all duration-200"
                >
                  {nav.title}
                </Link>
              ) : (
                <button
                  key={nav.id}
                  onClick={() => handleClick(nav)}
                  className="px-3 py-2 rounded-lg text-sm text-white
                             hover:bg-[#ff003315]
                             hover:text-[#ff0033]
                             transition-all duration-200 text-left"
                >
                  {nav.title}
                </button>
              )
            )}

          </div>

          {/* FOOTER LINE */}
          <div className="mt-3 border-t border-[#ff003322] pt-2 text-[10px] text-gray-500">
            system node v1.0
          </div>

        </div>
      )}
    </div>
  );
};

export default Menu;