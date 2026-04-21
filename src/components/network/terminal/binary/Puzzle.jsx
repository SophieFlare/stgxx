import React, { useState } from "react";

const Puzzle = ({ onSolved }) => {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");

  // encrypted word: "secureshell" -> ROT13
  const encrypted = "frpherfuryy";
  const password = "secureshell";

  const checkAnswer = () => {
    if (input.toLowerCase().trim() === password) {
      setStatus("ACCESS GRANTED");
      setTimeout(() => {
        onSolved(password);
      }, 800);
    } else {
      setStatus("ACCESS DENIED");
    }
  };

  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center font-mono text-red-500">

      <div className="border border-red-600 p-8 w-[420px] shadow-[0_0_25px_rgba(255,0,0,0.3)]">

        <div className="text-xs opacity-70 mb-4">
          // SYSTEM NODE LOCKED
        </div>

        <div className="mb-4 text-sm">
          DECODE ACCESS KEY:
        </div>

        <div className="mb-6 text-red-300 tracking-widest">
          {encrypted}
        </div>

        <div className="text-[10px] opacity-60 mb-3">
          HINT: ROT13 cipher active
        </div>

        <input
          className="w-full bg-black border border-red-600 px-3 py-2 text-red-400 outline-none"
          placeholder="enter decoded key..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={checkAnswer}
          className="mt-4 w-full border border-red-500 py-2 hover:bg-red-900 transition"
        >
          EXECUTE
        </button>

        {status && (
          <div className="mt-4 text-center text-xs">
            {status}
          </div>
        )}

      </div>
    </div>
  );
};

export default Puzzle;