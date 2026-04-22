import React, { useState, useEffect } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitorTab from "../network/SystemMonitorTab";
import SystemMonitor from "../network/SystemMonitor";

import MqttInbox from "../network/terminal/binary/MqttInbox";

import LvlCenter from "../network/terminal/binary/algorithm/core/LvlCenter";

const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  // 📬 MQTT SYSTEM
  const [mailBox, setMailBox] = useState([]);
  const [mailAlert, setMailAlert] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);

  useEffect(() => {
    if (mailBox.length > 0) {
      setMailAlert(true);
    }
  }, [mailBox]);

  return (
    <div>

      <SystemMonitorTab onOpen={() => setMonitorOpen(true)} />
      {monitorOpen && <SystemMonitor onClose={() => setMonitorOpen(false)} />}

      <SoposBtn setOpen={setSopoOpen} />
      <SoposTerm open={sopoOpen} setOpen={setSopoOpen} logs={[]} />

      <UserTBtn setOpen={setUserOpen} />

      {userOpen && (
        <div className="fixed bottom-20 left-4 z-[10000] w-[320px]">
          <UserTerminal onClose={() => setUserOpen(false)} />
        </div>
      )}

      {/* 📡 MQTT INBOX */}
      <MqttInbox
        mailBox={mailBox}
        alert={mailAlert}
        onOpen={() => setInboxOpen(true)}
        onClearAlert={() => setMailAlert(false)}
      />

      {/* 📬 INBOX MODAL */}
      {inboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-[10000] flex items-center justify-center text-red-400 font-mono">
          <div className="border border-red-600 p-4 w-[400px]">
            <div className="mb-2">MQTT FULL INBOX</div>

            {mailBox.map((m, i) => (
              <div key={i} className="border-b border-red-800 py-2">
                <div>FROM: {m.from}</div>
                <div>COMMAND: {m.command}</div>
                <div>PASSWORD: {m.password}</div>
              </div>
            ))}

            <button
              onClick={() => setInboxOpen(false)}
              className="mt-3 border border-red-500 px-3 py-1"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default RootPanel;