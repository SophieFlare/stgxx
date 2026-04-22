import React, { useState } from "react";

const solution = [
  [1, 2, 3, 4],
  [3, 4, 1, 2],
  [2, 1, 4, 3],
  [4, 3, 2, 1],
];

const lockedMap = [
  [true, false, true, false],
  [false, true, false, true],
  [true, false, false, true],
  [false, true, true, false],
];

const PASSWORD = "python80";

const Puzzle = ({ onSolved, onNext }) => {
  const [grid, setGrid] = useState([
    [1, "", 3, ""],
    ["", 4, "", 2],
    [2, "", "", 3],
    ["", 3, 2, ""],
  ]);

  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const updateCell = (r, c, value) => {
    if (lockedMap[r][c]) return;

    const newGrid = grid.map((row) => [...row]);
    newGrid[r][c] = value === "" ? "" : value;
    setGrid(newGrid);
  };

  const checkSolution = () => {
    let ok = true;

    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const val = grid[r][c] === "" ? null : Number(grid[r][c]);
        if (val !== solution[r][c]) ok = false;
      }
    }

    if (ok) {
      setStatus("ACCESS GRANTED");
      setSuccess(true);
      onSolved?.(PASSWORD);
    } else {
      setStatus("MATRIX DESYNC DETECTED");
      setSuccess(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center font-mono text-red-500 z-[9999]">

      <div className="relative border border-red-600 p-6 w-[380px] bg-black shadow-[0_0_40px_rgba(255,0,0,0.2)]">

        {/* HELP BUTTON ONLY (NO EXIT 😈) */}
        <div className="absolute top-2 right-2">
          <button
            onClick={() => setShowHelp((v) => !v)}
            className="text-red-500 text-sm hover:text-red-300 font-bold"
          >
            ?
          </button>
        </div>

        {/* 🔥 ADVANCED HELP OVERLAY */}
        {showHelp && (
          <div className="absolute inset-0 z-50 backdrop-blur-sm bg-black/90 border border-red-700 p-4 text-xs text-red-400 shadow-[0_0_60px_rgba(255,0,0,0.4)] animate-fadeIn">

            <div className="mb-3 text-red-300 tracking-widest">
              // SYSTEM ASSIST
            </div>

            {/* SHORT EXPLANATION */}
            <div className="mb-3 leading-relaxed">
              Fill grid so every row & column contains:
              <br />
              <span className="text-red-300">1 2 3 4 (no repeats)</span>
            </div>

            {/* ULTRA SHORT HINT */}
            <div className="mb-3 text-[11px] opacity-80">
              👉 Look at missing numbers per row.  
              👉 Locked cells = truth anchors.
            </div>

            {/* REVEAL ANSWER */}
            <button
              onClick={() => setShowAnswer((v) => !v)}
              className="border border-red-600 px-2 py-1 text-[10px] hover:bg-red-800 transition"
            >
              {showAnswer ? "HIDE SOLUTION" : "FORCE DECRYPT"}
            </button>

            {/* ANSWER DISPLAY */}
            {showAnswer && (
              <div className="mt-3 text-[11px] leading-relaxed text-red-300">
                {solution.map((row, i) => (
                  <div key={i}>{row.join(" ")}</div>
                ))}
              </div>
            )}

            {/* CLOSE HELP */}
            <button
              onClick={() => setShowHelp(false)}
              className="absolute bottom-3 right-3 border border-red-500 px-3 py-1 hover:bg-red-500 hover:text-black transition text-[10px]"
            >
              CLOSE
            </button>
          </div>
        )}

        {/* HEADER */}
        <div className="text-xs opacity-60 mb-3 tracking-widest">
          // CYBER GRID
        </div>

        <div className="mb-4 text-sm tracking-widest">
          DECRYPT SECTORS
        </div>

        {/* GRID */}
        <div className="grid grid-cols-4 gap-1 mb-4">
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const locked = lockedMap[r][c];

              return (
                <input
                  key={`${r}-${c}`}
                  value={cell}
                  onChange={(e) =>
                    updateCell(r, c, e.target.value.replace(/[^\d]/g, ""))
                  }
                  readOnly={locked}
                  maxLength={1}
                  className={`
                    w-12 h-12 text-center border outline-none
                    ${
                      locked
                        ? "bg-red-950 text-red-300 border-red-800 cursor-not-allowed"
                        : "bg-black text-red-400 border-red-600 focus:border-red-300 focus:shadow-[0_0_10px_rgba(255,0,0,0.6)]"
                    }
                  `}
                />
              );
            })
          )}
        </div>

        {/* EXECUTE */}
        <button
          onClick={checkSolution}
          className="w-full border border-red-500 py-2 hover:bg-red-900 transition"
        >
          EXECUTE
        </button>

        {/* STATUS */}
        {status && (
          <div className="text-center text-xs mt-3 animate-pulse">
            {status}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="mt-4 space-y-3">

            <div className="text-center text-green-400 text-sm tracking-widest animate-pulse">
              ✔ MATRIX RESOLVED
            </div>

            <button
              onClick={onNext}
              className="w-full border border-green-500 py-2 text-green-400 hover:bg-green-500 hover:text-black transition"
            >
              MQTT:1883 >>
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Puzzle;