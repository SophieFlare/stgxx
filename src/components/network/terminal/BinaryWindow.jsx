import React, { useEffect, useState } from "react";

const generateBinary = () => {
  return Array.from({ length: 80 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");
};

const BinaryWindow = ({ onClose }) => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLines((prev) => {
        const newLine = generateBinary();
        const updated = [...prev, newLine];

        // keep only last 25 lines for performance
        if (updated.length > 25) updated.shift();

        return updated;
      });
    }, 60); // ⚡ fast chaotic stream

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 overflow-hidden font-mono text-green-400">

      {/* TOP BAR */}
      <div className="flex justify-between items-center px-4 py-2 border-b border-green-600">
        <span className="text-xs tracking-widest">
          SYSTEM_STREAM.exe
        </span>

        <button
          onClick={onClose}
          className="text-green-400 border border-green-600 px-2 text-xs hover:bg-green-600 hover:text-black"
        >
          x
        </button>
      </div>

      {/* CHAOS STREAM */}
      <div className="relative h-full overflow-hidden">
        <div className="absolute bottom-0 w-full flex flex-col items-center">
          {lines.map((line, i) => (
            <p
              key={i}
              className="text-[10px] opacity-80 animate-[rise_2s_linear_forwards]"
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* ANIMATION */}
      <style>
        {`
          @keyframes rise {
            0% { transform: translateY(0px); opacity: 1; }
            100% { transform: translateY(-600px); opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};

export default BinaryWindow;