import React, { useState } from "react";

export const HomeSlider = ({ lenis }) => {
  const [activeNode, setActiveNode] = useState(0);

  const sections = [
    "home",
    "about",
    "journey",
    "overview",
    "experience",
    "tech",
    "projects",
    "skills",
    "gallery",
    "contact",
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
        <div key={index} className="flex items-center relative group">
          
          {/* DOT */}
          <div
            onClick={() => handleClick(index)}
            className={`home-dot cursor-pointer ${
              activeNode === index ? "active-dot" : ""
            }`}
          />

          {/* TOOLTIP */}
          <span className="home-tooltip">
            {section.toUpperCase()}
          </span>

          {/* LINE */}
          {index !== sections.length - 1 && <div className="home-line" />}
        </div>
      ))}

      {/* STYLES */}
      <style>{`
        /* DOT */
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
          animation: chaosGlow 0.18s infinite alternate;
        }

        /* ACTIVE DOT */
        .active-dot {
          background: #ff0033;
          box-shadow: 0 0 14px #ff0033, 0 0 30px #8b0000;
          transform: scale(1.5);
        }

        /* LINE */
        .home-line {
          width: 20px;
          height: 2px;
          margin-left: -2px;
          margin-right: -2px;
          background: #ff003355;
          box-shadow: 0 0 10px #ff003355;
          animation: pulseLine 1.4s infinite ease-in-out;
        }

        /* TOOLTIP */
        .home-tooltip {
          position: absolute;
          top: -24px;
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
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s ease, transform 0.2s ease;
          text-align: center;
          border: 1px solid #8b0000;
        }

        .group:hover .home-tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(-4px);
        }

        /* ANIMATIONS */
        @keyframes pulseLine {
          0% { opacity: 0.4; }
          50% { opacity: 0.9; }
          100% { opacity: 0.4; }
        }

        @keyframes chaosGlow {
          0%   { box-shadow: 0 0 12px #8b0000; }
          50%  { box-shadow: 0 0 20px #ff0033; }
          100% { box-shadow: 0 0 26px #5a0000; }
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