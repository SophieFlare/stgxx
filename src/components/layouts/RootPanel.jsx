import React, { useState } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitorTab from "../network/SystemMonitorTab";
import SystemMonitor from "../network/SystemMonitor";

import Puzzle from "../network/terminal/binary/Puzzle";
import PuzzleBtnRp from "../network/terminal/binary/PuzzleBtnRp";

const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [puzzleOpen, setPuzzleOpen] = useState(false);
const [puzzlePassword, setPuzzlePassword] = useState("");
  return (
    <div>

      <SystemMonitorTab onOpen={() => setMonitorOpen(true)} />

      {monitorOpen && (
        <SystemMonitor onClose={() => setMonitorOpen(false)} />
      )}

      <SoposBtn setOpen={setSopoOpen} />
      <SoposTerm open={sopoOpen} setOpen={setSopoOpen} logs={[]} />

      <UserTBtn setOpen={setUserOpen} />

      {userOpen && (
        <div className="fixed bottom-20 left-4 z-[10000] w-[320px]">
          <UserTerminal onClose={() => setUserOpen(false)} />
        </div>
      )}

      {/* 🧩 PUZZLE BUTTON */}
      <PuzzleBtnRp setOpen={setPuzzleOpen} />

      {/* 🧠 PUZZLE OVERLAY */}
   {puzzleOpen && (
  <Puzzle
    onSolved={(pwd) => {
      setPuzzlePassword(pwd); // 🔥 store it
    }}
    onClose={() => setPuzzleOpen(false)}
  />
)}
{puzzlePassword && (
  <div className="fixed bottom-24 right-8 text-violet-400 font-mono text-sm animate-pulse">
    ACCESS KEY: {puzzlePassword}
  </div>
)}
    </div>
  );
};

export default RootPanel;