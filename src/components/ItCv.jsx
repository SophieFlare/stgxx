import React, { useEffect, useState } from "react";

const lines = [
  "> Initializing system...",
  "> Checking network...",
  "> Securing endpoints...",
  "> System stable",
];
const ItCv = () => {
 const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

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
   <section
  className="h-screen bg-black text-red-500 flex items-center justify-center relative overflow-hidden"
 style={{
  backgroundImage: "url('/assets/dvd.gif')",
  backgroundSize: "contain",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}}
>  
      {/* Background glow */}
      <div className="absolute w-[500px] h-[500px] bg-red-700 opacity-10 blur-3xl rounded-full"></div>

      <div className="text-center z-10 max-w-2xl">
        
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-widest mb-6">
          IT SUPPORT SPECIALIST
        </h1>

        {/* Terminal typing */}
        <pre className="text-left text-sm md:text-base text-white bg-black border border-red-500 p-4 rounded-md min-h-[120px]">
          {text}
          <span className="animate-pulse">|</span>
        </pre>

        {/* Identity line */}
        <p className="mt-6 text-red-600 italic">
          I diagnose, stabilize, and secure digital systems.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <button className="border border-red-500 px-6 py-2 hover:bg-red-500 hover:text-black transition">
            Access Terminal
          </button>

          <button className="border border-gray-500 px-6 py-2 hover:bg-gray-700 transition">
            View Operations
          </button>
        </div>
      </div>
    </section>
  );
}

export default ItCv