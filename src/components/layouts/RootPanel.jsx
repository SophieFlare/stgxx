import React, { useState, useEffect } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitor from "../network/SystemMonitor";
import Mqtt from "../network/Mqtt";

const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [userBooted, setUserBooted] = useState(false);

  // ✅ AUTO OPEN ON PAGE LOAD
  useEffect(() => {
    setMonitorOpen(true);
  }, []);

  return (
    <div>

      {/* SYSTEM MONITOR ALWAYS ACTIVE AFTER LOAD */}
      {monitorOpen && (
        <SystemMonitor onClose={() => setMonitorOpen(false)} />
      )}

      <SoposBtn setOpen={setSopoOpen} />
      <SoposTerm open={sopoOpen} setOpen={setSopoOpen} logs={[]} />

      <UserTBtn setOpen={setUserOpen} />

      {userOpen && (
        <div className="fixed bottom-20 left-4 z-[10000] w-[320px]">
          <UserTerminal
            onClose={() => setUserOpen(false)}
            booted={userBooted}
            setBooted={setUserBooted}
          />
        </div>
      )}

      <Mqtt />
    </div>
  );
};

export default RootPanel;