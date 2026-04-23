import React, { useState } from "react";

export const HomeSlider = ({ lenis }) => {
  const [activeNode, setActiveNode] = useState(0);
  const [hovered, setHovered] = useState(null);

  const sections = [
    "home",
    "about",
    "journey",
    "overview",
    "experience",
    "tech",
    "projects",
    "skills",
    "gallery"
  ];

  const handleClick = (index) => {
    setActiveNode(index);

    const section = document.getElementById(sections[index]);
    if (!section) return;

    if (lenis?.current) {
      lenis.current.scrollTo(section, { duration: 1.2 });
    } else {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex items-center ml-4">

      {sections.map((section, index) => (
        <div
          key={index}
          className="flex items-center relative"
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
        >

          {/* DOT */}
          <div
            onClick={() => handleClick(index)}
            className={`home-dot cursor-pointer ${
              activeNode === index ? "active-dot" : ""
            }`}
          />

          {/* TOOLTIP (ONLY THIS NODE) */}
          {hovered === index && (
            <span className="home-tooltip">
              {section.toUpperCase()}
            </span>
          )}

          {/* LINE */}
          {index !== sections.length - 1 && <div className="home-line" />}
        </div>
      ))}

      {/* STYLES */}
      <style>{`
        .home-dot {
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: #8b0000;
          box-shadow: 0 0 10px #ff0033, 0 0 20px #8b0000;
          transition: 0.25s ease-out;
          animation: basePulse 1.6s infinite ease-in-out;
        }

        .home-dot:hover {
          transform: scale(1.4);
        }

        .active-dot {
          background: #ff0033;
          box-shadow: 0 0 14px #ff0033, 0 0 30px #8b0000;
          transform: scale(1.5);
        }

        .home-line {
          width: 20px;
          height: 2px;
          margin-left: -2px;
          margin-right: -2px;
          background: #ff003355;
          box-shadow: 0 0 10px #ff003355;
          animation: pulseLine 1.4s infinite ease-in-out;
        }

        .home-tooltip {
          position: absolute;
          top: -26px;
          left: 50%;
          transform: translateX(-50%);
          padding: 2px 6px;
          background: rgba(60, 0, 0, 0.85);
          color: #ff0033;
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1px;
          text-transform: uppercase;
          white-space: nowrap;
          border-radius: 4px;
          border: 1px solid #8b0000;
          pointer-events: none;
          animation: fadeIn 0.15s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(4px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        @keyframes pulseLine {
          0% { opacity: 0.4; }
          50% { opacity: 0.9; }
          100% { opacity: 0.4; }
        }

        @keyframes basePulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};