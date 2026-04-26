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

import StoryOv from "../algorithm/StoryOv";
import AlgBtn from "../algorithm/AlgBtn"; // ✅ ADD THIS

import MapBtn from "../algorithm/MapBtn";
import AlgMap from "../algorithm/AlgMap";
import PlayerOv from "../algorithm/PlayerOv";
import PlayerBtn from "../algorithm/PlayerBtn";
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

  // 🧠 STORY STATE
    const [playerOpen, setPlayerOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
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

      {/* SOPOS */}
      <SoposBtn setOpen={setSopoOpen} />
      <SoposTerm open={sopoOpen} setOpen={setSopoOpen} logs={[]} />

      {/* USER TERMINAL */}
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

      {/* MQTT */}
      <Mqtt locked={!mqttUnlocked} />

      {/* ADMIN */}
      <AdminBtn onClick={() => setAdminOpen(true)} />

      {adminOpen && (
        <AdminTerminal
          onClose={() => setAdminOpen(false)}
          onSuccess={() => {
            setAdminUnlocked(true);
            setAdminOpen(false);
          }}
        />
      )}

      {/* 🟣 ALG BUTTON */}
  <AlgBtn 
  onClick={() => setStoryOpen((prev) => !prev)} 
  active={storyOpen}
/>
      {/* 🟣 STORY OVERLAY */}
      {storyOpen && (
        <StoryOv onClose={() => setStoryOpen(false)} />
      )}

  <MapBtn 
  onClick={() => setMapOpen((prev) => !prev)} 
  active={mapOpen}
/>
      {mapOpen && (
        <AlgMap onClose={() => setMapOpen(false)} />
      )}

          
<PlayerBtn 
  onClick={() => setPlayerOpen((prev) => !prev)} 
  active={playerOpen}
/>

{playerOpen && (
  <PlayerOv onClose={() => setPlayerOpen(false)} />
)}
    </div>
  );
};

export default RootPanel;