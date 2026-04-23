import React, { useState, useEffect } from "react";

import SoposBtn from "../network/SoposBtn";
import SoposTerm from "../network/SoposTerm";

import UserTBtn from "../network/terminal/UserTBtn";
import UserTerminal from "../network/terminal/UserTerminal";

import SystemMonitor from "../network/SystemMonitor";
import Mqtt from "../network/Mqtt";
import InboxOv from "../network/InboxOv";

import AdminBtn from "./admin/AdminBtn";
import AdminTerminal from "./admin/AdminTerminal";

const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [userBooted, setUserBooted] = useState(false);

  const [inboxOpen, setInboxOpen] = useState(false);

  // 🔒 MQTT LOCK STATE
  const [mqttUnlocked, setMqttUnlocked] = useState(false);
const [adminOpen, setAdminOpen] = useState(false);
const [adminUnlocked, setAdminUnlocked] = useState(false);
  // auto open system monitor
  useEffect(() => {
    setMonitorOpen(true);
  }, []);

  // inbox trigger (global call)
  useEffect(() => {
    window.__showInbox = () => {
      setInboxOpen(true);

      setTimeout(() => {
        setInboxOpen(false);
      }, 45000);
    };

    return () => {
      delete window.__showInbox;
    };
  }, []);

  return (
    <div>

      {/* SYSTEM MONITOR */}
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

      {/* INBOX OVERLAY */}
      <InboxOv
        open={inboxOpen}
        onClose={() => setInboxOpen(false)}
        onOpenMqtt={() => {
          setInboxOpen(false);
          setMqttUnlocked(true); // 🔓 unlock mqtt here
        }}
      />

      {/* ✅ MQTT ALWAYS VISIBLE */}
      <Mqtt locked={!mqttUnlocked} />
  {/* ADMIN BUTTON (bottom center) */}
      <AdminBtn onClick={() => setAdminOpen(true)} />

      {/* ADMIN TERMINAL */}
      {adminOpen && (
        <AdminTerminal
          onClose={() => setAdminOpen(false)}
          onSuccess={() => {
            setAdminUnlocked(true);
            setAdminOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default RootPanel;