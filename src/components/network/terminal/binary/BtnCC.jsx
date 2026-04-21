import React, { useState } from "react";
import NCBtn from "./NCBtn";
import DecryptBtn from "./DecryptBtn";
import SSHBtn from "./SSHBtn";
import DecryptSystem from "./DecryptSystem";
import SSHOverlay from "./SSHOverlay";

const BtnCC = () => {
  const [decryptOpen, setDecryptOpen] = useState(false);
  const [ncUnlocked, setNcUnlocked] = useState(false);
  const [sshUnlocked, setSshUnlocked] = useState(false);
  const [sshOpen, setSshOpen] = useState(false);
const [netcatOpen, setNetcatOpen] = useState(false);
  return (
    <>
      {/* 🔘 DECRYPT */}
      <div className="absolute top-[40%] right-[2%]">
        <DecryptBtn
          locked={false}
          onClick={() => setDecryptOpen(true)}
        />
      </div>

      {/* 🧠 DECRYPT SYSTEM */}
      <DecryptSystem
        open={decryptOpen}
        onClose={() => {
          setDecryptOpen(false);
          setSshUnlocked(true); // 🔓 unlock SSH
        }}
      />

      {/* 🔘 SSH BTN */}
      <div className="absolute bottom-10 right-10">
        <SSHBtn
          locked={!sshUnlocked}
          onOpen={() => setSshOpen(true)}
        />
      </div>

      {/* 🧠 SSH OVERLAY */}
      <SSHOverlay
        open={sshOpen}
        onClose={() => setSshOpen(false)}
        onSuccess={() => setNcUnlocked(true)} // 🔓 unlock NC
      />

      {/* 🔘 NETCAT BTN */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
       <NCBtn
  unlocked={ncUnlocked}
  onOpen={() => setNetcatOpen(true)}
/>
      </div>
    </>
  );
};

export default BtnCC;