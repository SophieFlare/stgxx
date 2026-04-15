import React from "react";
import { Link } from "react-router-dom";

const Menu = ({ isOpen, setIsOpen, navLinks, setActive, setTerminalOpen
}) => 
  {return (
    <div className="relative z-50">

      {/* MENU BUTTON */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="menu-dot w-12 h-12 rounded-full cursor-pointer flex flex-col justify-center items-center gap-[4px]"
      >
        <span className="menu-line"></span>
        <span className="menu-line"></span>
        <span className="menu-line"></span>
      </div>

      {/* MENU BOX */}
      {isOpen && (
        <div className="absolute top-[72px] right-0 w-64 bg-[#120303] border border-[#ff003344] rounded-xl p-6">
          <div className="flex flex-col gap-5">

            {navLinks.map((nav) =>
              nav.type === "route" ? (
                <Link
                  key={nav.id}
                  to={nav.path}
                  onClick={() => {
                    setIsOpen(false);
                    setActive(nav.title);
                  }}
                  className="text-left text-white hover:text-red-400"
                >
                  {nav.title}
                </Link>
              ) : (
                <button
                  key={nav.id}
                  onClick={() => {
                    setIsOpen(false);
                    setActive(nav.title);

                 if (nav.id === "terminal") {
                    setTerminalOpen(true);
                  }
                  }}
                  className="text-left text-white hover:text-red-400"
                >
                  {nav.title}
                </button>
              )
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;