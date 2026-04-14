import React, { useRef, useEffect, useState } from "react"; 
import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame"; // <-- import SectionFrame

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
      const newLog = `PORT ${Math.floor(Math.random() * 65535)} OPEN`;
      setLogs((prev) => [...prev.slice(-9), newLog]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative w-full h-auto overflow-hidden bg-[#050008] px-6 sm:px-16 py-8"
      ref={containerRef}
    >
      {/* --- Outer Section Frame --- */}
      <SectionFrame />

      {/* terminal background */}
      <div className="terminal-overlay"></div>
      <div className="scanline"></div>

      {/* tech balls */}
      <div className="relative z-10 grid grid-cols-2 gap-10 sm:flex sm:flex-row sm:flex-wrap sm:justify-center">
        {technologies.map((tech) => (
          <div key={tech.name} className="w-28 h-28 relative flex justify-center items-center tech-node">
            <BallCanvas icon={tech.icon} />
            <div className="absolute bottom-[-20px] w-full text-center">
              <GlitchText className="glitch text-[#bb86fc] text-[12px]" data-text={tech.name}>
                {tech.name}
              </GlitchText>
            </div>
          </div>
        ))}
      </div>

      {/* connection lines */}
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
                stroke="#BB86FC"
                strokeWidth="1.5"
                className="opacity-30 animate-pulse"
              />
            ) : null
          )
        )}
      </svg>

      {/* terminal logs */}
      <div className="relative w-full max-w-4xl mx-auto mt-8 bg-[#0a0010] border border-[#915EFF]  p-4 font-mono text-[#bb86fc] text-[14px] z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-[#FF66FF] animate-scan"></div>

        <div className="relative z-10 flex flex-col gap-1">
          {logs.map((log, i) => (
            <p key={i}>{log}</p>
          ))}
        </div>
      </div>

      {/* inline CSS */}
      <style>{`
        .terminal-overlay {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent 2px
          ),
          repeating-linear-gradient(
            to right, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 1px, transparent 1px, transparent 2px
          );
          z-index: 0;
          pointer-events: none;
        }

        .scanline {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            to bottom, rgba(255,255,255,0.02), rgba(255,255,255,0.02) 2px, transparent 2px, transparent 4px
          );
          z-index: 1;
          pointer-events: none;
          animation: scanlineMove 3s linear infinite;
        }

        @keyframes scanlineMove {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }

        .glitch { position: relative; display: inline-block; color: #bb86fc; }
        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          color: #00ff99;
          overflow: hidden;
          clip: rect(0,0,0,0);
        }
        .glitch::before { animation: glitchTop 2s infinite linear alternate-reverse; }
        .glitch::after { animation: glitchBottom 2s infinite linear alternate-reverse; }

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
        .animate-scan { animation: scan 3s linear infinite; }
      `}</style>
    </section>
  );
};

export default SectionWrapper(Tech, "");
