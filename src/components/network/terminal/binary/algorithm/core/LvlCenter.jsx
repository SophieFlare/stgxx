import React, { useState } from "react";

import Decrypt from "../modules/Decrypt";
import SSH from "../modules/SSH";
import NetCat from "../modules/NetCat";
import Puzzle from "../modules/Puzzle";
import Mail from "../modules/Mail";
import Boot from "../modules/Boot";

const LvlCenter = ({ activeNode, setActiveNode }) => {
  const close = () => setActiveNode(null);

  // 🧠 local game memory (OK here)
  const [gameData, setGameData] = useState({
    command: "",
    password: "",
  });

  // 🔥 progression handler
  const handleSolved = (nextNode, data) => {
    if (data) {
      setGameData((prev) => ({ ...prev, ...data }));
    }

    setActiveNode(nextNode || null);
  };

  return (
    <>
      {activeNode === "boot" && (
        <Boot
          onClose={close}
          onSolved={() => handleSolved("decrypt")}
        />
      )}

      {activeNode === "decrypt" && (
        <Decrypt
          onClose={close}
          onUnlock={(data) => handleSolved("ssh", data)}
        />
      )}

      {activeNode === "ssh" && (
        <SSH
          onClose={close}
          onUnlock={(data) => handleSolved("puzzle", data)}
        />
      )}

      {activeNode === "puzzle" && (
        <Puzzle
          onClose={close}
          onSolved={() => handleSolved("mail")}
        />
      )}

 <Mail
  onClose={close}
  onSolved={(data) => {
    setMailBox((prev) => [...prev, data]);
    handleSolved("netcat");
  }}
/>

      {activeNode === "netcat" && (
        <NetCat
          onClose={close}
          onSolved={() => handleSolved(null)}
        />
      )}
    </>
  );
};

export default LvlCenter;