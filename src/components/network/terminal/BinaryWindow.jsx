
import React, { useEffect, useState } from "react";

const generateBinary = () =>
  Array.from({ length: 60 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");

// 🪟 single mini window component
const MiniWindow = ({ size, position, color }) => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLines((prev) => {
        const next = [...prev, generateBinary()];
        if (next.length > 12) next.shift();
        return next;
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="absolute border overflow-hidden font-mono"
      style={{
        width: size.width,
        height: size.height,
        top: position.top,
        left: position.left,
        borderColor: color,
        backgroundColor: "rgba(0,0,0,0.9)",
        boxShadow: `0 0 20px ${color}`,
      }}
    >
      {/* header */}
      <div
        className="flex justify-between px-2 py-1 text-[10px] border-b"
        style={{ borderColor: color, color }}
      >
        <span>STREAM.exe</span>
      </div>

      {/* binary content */}
      <div className="p-2 text-[9px] leading-none overflow-hidden">
        {lines.map((l, i) => (
          <p key={i} style={{ color }}>
            {l}
          </p>
        ))}
      </div>
    </div>
  );
};

const BinaryWindow = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">

      {/* TOP BAR (main container) */}
      <div className="flex justify-between items-center px-4 py-2 border-b border-red-600 text-red-400 font-mono text-xs">
        <span>SYSTEM_INFECTION.exe</span>

        <button
          onClick={onClose}
          className="border border-red-600 px-2 hover:bg-red-600 hover:text-black"
        >
          x
        </button>
      </div>

      {/* 🌊 MULTI MINI WINDOWS */}
      <MiniWindow
        size={{ width: "180px", height: "140px" }}
        position={{ top: "20%", left: "10%" }}
        color="#ff0033"
      />

      <MiniWindow
        size={{ width: "220px", height: "160px" }}
        position={{ top: "30%", left: "55%" }}
        color="#ffffff"
      />

      <MiniWindow
        size={{ width: "260px", height: "180px" }}
        position={{ top: "65%", left: "20%" }}
        color="#ff0033"
      />

    </div>
  );
};

export default BinaryWindow;