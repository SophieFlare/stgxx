import React, { useEffect, useState } from "react";

const makeBinary = () =>
  Array.from({ length: 90 }, () =>
    Math.random() > 0.5 ? "1" : "0"
  ).join("");

const BinaryOverlay = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLines((prev) => {
        const next = [...prev, makeBinary()];
        if (next.length > 40) next.shift(); // more density
        return next;
      });
    }, 40); // ⚡ faster chaos

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden bg-black">

      {/* CHAOS STREAM */}
      <div className="absolute bottom-0 w-full flex flex-col items-center font-mono text-sm sm:text-base leading-none tracking-widest">

        {lines.map((line, i) => (
          <p
            key={i}
            className="animate-[rise_1.8s_linear_forwards] opacity-90"
            style={{
              color: "#ff0033",
              fontSize: "26px",
              textShadow: "0 0 8px rgba(255,0,0,0.6)"
            }}
          >
            {line}
          </p>
        ))}

      </div>

      {/* GLOBAL OVERLAY FLASH */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-40" />

      {/* ANIMATION */}
      <style>
        {`
          @keyframes rise {
            0% {
              transform: translateY(0);
              opacity: 1;
              filter: blur(0px);
            }
            100% {
              transform: translateY(-900px);
              opacity: 0;
              filter: blur(1px);
            }
          }
        `}
      </style>
    </div>
  );
};

export default BinaryOverlay;