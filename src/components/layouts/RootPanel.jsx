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
import AlgBtn from "../algorithm/AlgBtn";

import MapBtn from "../algorithm/MapBtn";
import AlgMap from "../algorithm/AlgMap";

import PlayerOv from "../algorithm/player/PlayerOv";
import PlayerBtn from "../algorithm/player/PlayerBtn";

import { setPlayer } from "../algorithm/player/playerStore";

const RootPanel = () => {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [sopoOpen, setSopoOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [userBooted, setUserBooted] = useState(false);

  const [inboxOpen, setInboxOpen] = useState(false);

  const [mqttUnlocked, setMqttUnlocked] = useState(false);
const [mqttOpen, setMqttOpen] = useState(false);

  const [adminOpen, setAdminOpen] = useState(false);

  const [storyOpen, setStoryOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);

  useEffect(() => {
    setMonitorOpen(true);
  }, []);

  useEffect(() => {
    window.__showInbox = () => {
      setInboxOpen(true);
      setTimeout(() => setInboxOpen(false), 45000);
    };
    return () => delete window.__showInbox;
  }, []);

  return (
    <div>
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

      <InboxOv
        open={inboxOpen}
        onClose={() => setInboxOpen(false)}
        onOpenMqtt={() => {
          setInboxOpen(false);
          setMqttUnlocked(true);
            setMqttOpen(true);
        }}
      />

    <Mqtt 
  locked={!mqttUnlocked} 
  open={mqttOpen} 
  setOpen={setMqttOpen} 
/>

      <AdminBtn onClick={() => setAdminOpen(true)} />

      {adminOpen && (
        <AdminTerminal onClose={() => setAdminOpen(false)} />
      )}




      {/* STORY */}
      <AlgBtn onClick={() => setStoryOpen((p) => !p)} />
  {storyOpen && (
  <StoryOv
    onClose={() => setStoryOpen(false)}
    setStoryOpen={setStoryOpen}   // 🔥 ADD THIS
  />
)}
      {/* MAP */}
      <MapBtn onClick={() => setMapOpen((p) => !p)} />
   {mapOpen && (
  <AlgMap
    onClose={() => setMapOpen(false)}
    onStart={() => {
      setMapOpen(false);   // close map
      setStoryOpen(false); // 💥 CLOSE STORY TOO
    }}
  />
)}




      {/* PLAYER CREATION */}
      <PlayerBtn onClick={() => setPlayerOpen(true)} />

      {playerOpen && (
      <PlayerOv
  onClose={() => setPlayerOpen(false)}
  onComplete={(data) => {
    setPlayer(data);
    setPlayerOpen(false);

    setStoryOpen(false);   // 🔥 CLOSE STORY HERE
    setMapOpen(true);
  }}
/>
      )}

    </div>
  );
};

export default RootPanel;