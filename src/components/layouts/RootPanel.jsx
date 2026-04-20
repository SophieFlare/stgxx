import React, { useState } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitorTab from "../network/SystemMonitorTab";

import SystemMonitor from "../network/SystemMonitor";
const RootPanel = () => {
  // Sopos terminal
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);

  // User terminal
  const [userOpen, setUserOpen] = useState(false);

  return (
    <>
       <SystemMonitorTab onOpen={() => setMonitorOpen(true)} />

      {/* MODAL */}
      {monitorOpen && (
        <SystemMonitor onClose={() => setMonitorOpen(false)} />
      )}
      {/* RIGHT SIDE SYSTEM (Sopos) */}
      <SoposBtn setOpen={setSopoOpen} />
      <SoposTerm open={sopoOpen} setOpen={setSopoOpen} logs={[]} />

      {/* LEFT SIDE SYSTEM (User Terminal) */}
      <UserTBtn setOpen={setUserOpen} />

      {userOpen && (
        <div className="fixed bottom-20 left-4 z-50 w-[320px]">
   <UserTerminal onClose={() => setUserOpen(false)} />
        </div>

        
      )}
      
    </>
  );
};

export default RootPanel;