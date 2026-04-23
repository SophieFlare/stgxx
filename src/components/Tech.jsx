import React, { useRef, useEffect, useState } from "react"; 
import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame";

const Tech = () => {
  const containerRef = useRef(null);
  const [positions, setPositions] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const updatePositions = () => {
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const nodes = Array.from(containerRef.current.querySelectorAll(".tech-node"));

        setPositions(
          nodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return {
              x: rect.left + rect.width / 2 - containerRect.left,
              y: rect.top + rect.height / 2 - containerRect.top,
            };
          })
        );
      }
    };

    updatePositions();
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = `PORT ${Math.floor(Math.random() * 65535)} BREACH DETECTED`;
      setLogs((prev) => [...prev.slice(-9), newLog]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
    id="tech"
      className="relative w-full h-auto overflow-hidden bg-black px-6 sm:px-16 py-8"
      ref={containerRef}
    >
      <SectionFrame />

      {/* RED TERMINAL BACKGROUND */}
      <div className="terminal-overlay"></div>
      <div className="scanline"></div>

      {/* tech balls */}
      <div className="relative z-10 grid grid-cols-2 gap-10 sm:flex sm:flex-row sm:flex-wrap sm:justify-center">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="w-28 h-28 relative flex justify-center items-center tech-node"
          >
            <BallCanvas icon={tech.icon} />

            <div className="absolute bottom-[-20px] w-full text-center">
              <GlitchText className="text-[#ff1a1a] text-[12px]" data-text={tech.name}>
                {tech.name}
              </GlitchText>
            </div>
          </div>
        ))}
      </div>

      {/* connection lines (RED instead of purple) */}
      <svg className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        {positions.map((a, i) =>
          positions.map((b, j) =>
            i < j ? (
              <line
                key={`${i}-${j}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#ff0033"
                strokeWidth="1.5"
                className="opacity-40 animate-pulse"
              />
            ) : null
          )
        )}
      </svg>

      {/* terminal logs */}
      <div className="relative w-full max-w-4xl mx-auto mt-8 bg-black border border-[#ff0033] p-4 font-mono text-[#ff1a1a] text-[14px] z-10 overflow-hidden shadow-[0_0_20px_#ff0033]">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-[#ff0033] animate-scan"></div>

        <div className="relative z-10 flex flex-col gap-1">
          {logs.map((log, i) => (
            <p key={i} className="text-[#ff1a1a]">
              {log}
            </p>
          ))}
        </div>
      </div>

      {/* INLINE STYLES (RED CYBER TERMINAL) */}
      <style>{`
        .terminal-overlay {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom,
            rgba(255, 0, 51, 0.05),
            rgba(255, 0, 51, 0.05) 1px,
            transparent 1px,
            transparent 3px
          );
          z-index: 0;
          pointer-events: none;
        }

        .scanline {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom,
            rgba(255, 0, 51, 0.03),
            rgba(255, 0, 51, 0.03) 2px,
            transparent 2px,
            transparent 5px
          );
          z-index: 1;
          pointer-events: none;
          animation: scanlineMove 3s linear infinite;
        }

        @keyframes scanlineMove {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }

        .glitch {
          position: relative;
          display: inline-block;
          color: #ff1a1a;
        }

        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          color: #ff0033;
          overflow: hidden;
          clip: rect(0,0,0,0);
        }

        .glitch::before {
          animation: glitchTop 2s infinite linear alternate-reverse;
        }

        .glitch::after {
          animation: glitchBottom 2s infinite linear alternate-reverse;
        }

        @keyframes glitchTop {
          0% { clip: rect(0,100%,0,0); transform: translate(-2px,-2px); }
          50% { clip: rect(0,100%,50%,0); transform: translate(2px,2px); }
          100% { clip: rect(0,100%,0,0); transform: translate(-2px,0); }
        }

        @keyframes glitchBottom {
          0% { clip: rect(50%,100%,100%,0); transform: translate(2px,2px); }
          50% { clip: rect(50%,100%,100%,0); transform: translate(-2px,-2px); }
          100% { clip: rect(50%,100%,100%,0); transform: translate(2px,0); }
        }

        @keyframes scan {
          0% { top: 0; }
          50% { top: 100%; }
          100% { top: 0; }
        }

        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default SectionWrapper(Tech, "");