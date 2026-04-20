import React, { useEffect, useState, useRef } from "react";

const MESSAGES = [
  "Hi?",
  "Are you there?",
  "I can see the system...",
  "Something is wrong here..."
];

const SPEED = 55;

const SopoMsg = () => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const intervalRef = useRef(null);

  const message = MESSAGES[index];

  // typing effect
  useEffect(() => {
    let i = 0;
    setText("");

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      i++;
      setText(message.slice(0, i));

      if (i >= message.length) clearInterval(intervalRef.current);
    }, SPEED);

    return () => clearInterval(intervalRef.current);
  }, [index]);

  const next = () => {
    setIndex((p) => (p + 1 >= MESSAGES.length ? 0 : p + 1));
  };

  const prev = () => {
    setIndex((p) => (p - 1 < 0 ? MESSAGES.length - 1 : p - 1));
  };

  return (
    <div className="absolute inset-0 font-mono">

      {/* 📡 CONNECTION LINE (cat → right → up → box) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <path
          d="
            M 50% 50%
            L 75% 50%
            L 75% 15%
          "
          stroke="rgba(255,0,0,0.7)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 6"
        />
      </svg>

      {/* 🐱 CENTER CAT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="
            text-red-700
            text-[340px]
            leading-none
            drop-shadow-[0_0_30px_rgba(255,0,0,0.9)]
            animate-pulse
            select-none
          "
        >
          𑄝
        </div>
      </div>

      {/* 💬 MESSAGE BOX (TOP RIGHT) */}
      <div className="absolute top-16 right-6 w-[320px] h-[200px] bg-black/90 border border-red-500 shadow-[0_0_30px_rgba(255,0,0,0.6)] rounded-md p-4 flex flex-col justify-between">

        {/* header */}
        <div className="text-[10px] text-red-400 border-b border-red-900 pb-1 flex justify-between">
          <span>User : NetCat(sopo)</span>
          <span className="animate-pulse text-red-600">● ACTIVE</span>
        </div>

        {/* message */}
        <div className="text-red-400 text-lg min-h-[120px]">
          {text}
          <span className="animate-pulse">▍</span>
        </div>

        {/* nav */}
        <div className="flex justify-between items-center text-xs text-red-500 border-t border-red-900 pt-2">

          <button onClick={prev} className="hover:text-white">
            ⬅ prev
          </button>

          <span className="opacity-60">
            {index + 1} / {MESSAGES.length}
          </span>

          <button onClick={next} className="hover:text-white">
            next ➡
          </button>

        </div>

      </div>

    </div>
  );
};

export default SopoMsg;