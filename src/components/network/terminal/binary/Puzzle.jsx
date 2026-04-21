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

const Puzzle = ({ onSolved, onClose }) => {
  const [grid, setGrid] = useState([
    [1, "", 3, ""],
    ["", 4, "", 2],
    [2, "", "", 3],
    ["", 3, 2, ""],
  ]);

  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
const [showHelp, setShowHelp] = useState(false);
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

      // 🔓 send password upward
      onSolved?.(PASSWORD);
    } else {
      setStatus("MATRIX DESYNC DETECTED");
      setSuccess(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center font-mono text-red-500 z-[9999]">

      <div className="relative border border-red-600 p-6 w-[380px] bg-black shadow-[0_0_40px_rgba(255,0,0,0.2)]">

        {/* ❌ CLOSE BUTTON */}
 <div className="absolute top-2 right-2 flex gap-2">
  {/* ❓ HELP BUTTON */}
  <button
    onClick={() => setShowHelp((v) => !v)}
    className="
      text-red-500 text-sm
      hover:text-red-300
      transition
      font-bold
    "
  >
    ?
  </button>

  {/* ❌ CLOSE BUTTON */}
  <button
    onClick={onClose}
    className="
      text-red-500 text-sm
      hover:text-red-300
      transition
      font-bold
    "
  >
    ✖
  </button>
</div>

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
                    updateCell(r, c, e.target.value.replace(/\D/g, ""))
                  }
                  readOnly={locked}
                  className={`
                    w-12 h-12 text-center border outline-none

                    ${
                      locked
                        ? "bg-red-950 text-red-300 border-red-800 cursor-not-allowed"
                        : "bg-black text-red-400 border-red-600 focus:border-red-300"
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

        {/* ✅ PASSWORD */}
        {success && (
          <div className="mt-4 text-center text-green-400 text-sm tracking-widest animate-pulse">
            PASSWORD: {PASSWORD}
          </div>
        )}

        {/* CONTINUE BUTTON */}
        {success && (
          <button
            onClick={onClose}
            className="mt-3 w-full border border-green-500 py-1 text-green-400 hover:bg-green-900 transition"
          >
            CONTINUE
          </button>
        )}
{showHelp && (
  <div className="mb-4 text-xs border border-red-700 p-3 bg-black text-red-400 leading-relaxed">
    <div className="mb-2">// HELP</div>

    Fill the grid so it matches the correct pattern.

    <ul className="mt-2 list-disc ml-4 space-y-1">
      <li>Each row & column must contain numbers 1–4</li>
      <li>Red cells are locked and cannot be changed</li>
      <li>All numbers must match the hidden matrix</li>
    </ul>
  </div>
)}
      </div>
    </div>
  );
};

export default Puzzle;