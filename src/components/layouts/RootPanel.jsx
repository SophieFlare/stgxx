import React, { useState } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitorTab from "../network/SystemMonitorTab";
import SystemMonitor from "../network/SystemMonitor";


const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [puzzleOpen, setPuzzleOpen] = useState(false);
const [puzzlePassword, setPuzzlePassword] = useState("");  const [mailBox, setMailBox] = useState([]);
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
  {/* 📬 MQTT BUTTON (MAIL VIEWER) */}
      <button
        onClick={() => setMailBox((m) => [...m])}
        className="fixed top-4 right-4 z-[9999] text-red-400 border border-red-500 px-3 py-1"
      >
        MQTT INBOX ({mailBox.length})
      </button>

      {/* 📡 MAIL FEED */}
      <div className="fixed bottom-4 right-4 w-[320px] bg-black border border-red-600 p-3 text-xs">
        <div className="text-red-400 mb-2">SYSTEM MAILBOX</div>

        {mailBox.length === 0 ? (
          <div className="opacity-50">NO TRANSMISSIONS</div>
        ) : (
          mailBox.map((mail, i) => (
            <div key={i} className="border-b border-red-900 py-1">
              <div>FROM: {mail.from}</div>
              <div>CMD: {mail.command}</div>
              <div>PASS: {mail.password}</div>
            </div>
          ))
        )}
      </div>
  
    </div>
  );
};

export default RootPanel;