import React from "react";
import NCBtn from "./NCBtn";
import DecryptBtn from "./DecryptBtn";
import SSHBtn from "./SSHBtn";
import DecryptSystem from "./DecryptSystem";
import SSHOverlay from "./SSHOverlay";

const BtnCC = ({
  ncUnlocked,
  setNcUnlocked,
  setNetcatOpen,
  sshUnlocked,
  setSshUnlocked,
  sshOpen,
  setSshOpen,
  decryptOpen,
  setDecryptOpen
}) => {
  return (
    <>

      {/* 🔘 DECRYPT */}
      <div className="absolute top-[40%] right-[2%]">
        <DecryptBtn onClick={() => setDecryptOpen(true)} locked={false} />
      </div>

      {/* 🧠 DECRYPT SYSTEM */}
      <DecryptSystem
        open={decryptOpen}
        onClose={() => {
          setDecryptOpen(false);
          setSshUnlocked(true);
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
        onSuccess={() => setNcUnlocked(true)}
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