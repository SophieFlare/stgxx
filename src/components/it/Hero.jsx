import React, { useEffect, useState } from "react";
import TerminalOv from "./TerminalOv";
import OperationsOv from "./OperationsOv";

const lines = [
  "> Initializing system...",
  "> Checking network...",
  "> Securing endpoints...",
  "> System stable",
];

function Hero() {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const [showTerminal, setShowTerminal] = useState(false);
  const [showOps, setShowOps] = useState(false);

  useEffect(() => {
    if (lineIndex < lines.length) {
      if (charIndex < lines[lineIndex].length) {
        const timeout = setTimeout(() => {
          setText((prev) => prev + lines[lineIndex][charIndex]);
          setCharIndex(charIndex + 1);
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setText((prev) => prev + "\n");
          setLineIndex(lineIndex + 1);
          setCharIndex(0);
        }, 400);
        return () => clearTimeout(timeout);
      }
    }
  }, [charIndex, lineIndex]);

  return (
    <section className="h-screen text-[#ff0033] flex items-center justify-center relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[500px] h-[500px] bg-[#ff0033] opacity-10 blur-3xl rounded-full"></div>

      <div className="text-center z-10 max-w-2xl">

        <h1 className="text-5xl md:text-6xl font-bold tracking-widest mb-6">
          IT SUPPORT SPECIALIST
        </h1>

        <pre className="text-left text-sm md:text-base text-white bg-black border border-[#ff0033] p-4 rounded-md min-h-[120px]">
          {text}
          <span className="animate-pulse">|</span>
        </pre>

        <p className="mt-6 text-[#ff0033] italic">
          I diagnose, stabilize, and secure digital systems.
        </p>

        {/* BUTTONS */}
        <div className="mt-8 flex gap-4 justify-center">
          <button
            onClick={() => setShowTerminal(true)}
            className="border border-[#ffffff] px-6 py-2 hover:bg-[#ffffff] hover:text-black transition"
          >
            Access Terminal
          </button>

          <button
            onClick={() => setShowOps(true)}
            className="border border-white px-6 py-2 hover:bg-white hover:text-black transition"
          >
            View Operations
          </button>
        </div>
      </div>

      {/* OVERLAYS */}
      {showTerminal && (
        <TerminalOv onClose={() => setShowTerminal(false)} />
      )}

      {showOps && (
        <OperationsOv onClose={() => setShowOps(false)} />
      )}

    </section>
  );
}

export default Hero;