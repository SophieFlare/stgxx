import React, { useEffect, useState } from "react";

const generateBinary = () =>
  Array.from({ length: 60 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");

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
      className="absolute border font-mono"
      style={{
        width: size.width,
        height: size.height,
        top: position.top,
        left: position.left,

        // 🔥 FIX: true positioning (centered instead of top-left anchored)
        transform: "translate(-50%, -50%)",

        borderColor: color,
        backgroundColor: "rgba(0,0,0,0.9)",
        boxShadow: `0 0 20px ${color}`,
      }}
    >
      {/* header */}
      <div
        className="px-2 py-1 text-[10px] border-b"
        style={{ borderColor: color, color }}
      >
        STREAM.exe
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

const BinaryStreams = () => {
  return (
    // 🔥 FIX: proper positioning layer
    <div className="absolute inset-0">

      <MiniWindow
        size={{ width: "180px", height: "140px" }}
        position={{ top: "30%", left: "18%" }}
        color="#ff0033"
      />

      <MiniWindow
        size={{ width: "220px", height: "160px" }}
        position={{ top: "60%", left: "91%" }}
        color="red"
      />

      <MiniWindow
        size={{ width: "260px", height: "180px" }}
        position={{ top: "65%", left: "20%" }}
        color="#ff0033"
      />

    </div>
  );
};

export default BinaryStreams;