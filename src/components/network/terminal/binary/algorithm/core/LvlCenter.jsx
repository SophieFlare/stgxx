import React, { useState } from "react";

import Decrypt from "../modules/Decrypt";
import SSH from "../modules/SSH";
import NetCat from "../modules/NetCat";
import Puzzle from "../modules/Puzzle";
import Mail from "../modules/Mail";
import Boot from "../modules/Boot";

const LvlCenter = ({ activeNode, setActiveNode }) => {
  const close = () => setActiveNode(null);

  const handleNext = (next) => {
    setActiveNode(next || null);
  };

  return (
    <>
      {activeNode === "boot" && (
        <Boot onClose={close} onSolved={() => handleNext("decrypt")} />
      )}

      {activeNode === "decrypt" && (
        <Decrypt onClose={close} onUnlock={() => handleNext("ssh")} />
      )}

      {activeNode === "ssh" && (
        <SSH onClose={close} onUnlock={() => handleNext("puzzle")} />
      )}

      {activeNode === "puzzle" && (
        <Puzzle onClose={close} onSolved={() => handleNext("mail")} />
      )}

      {activeNode === "mail" && (
        <Mail onClose={close} onSolved={() => handleNext("netcat")} />
      )}

      {activeNode === "netcat" && (
        <NetCat onClose={close} onSolved={() => handleNext(null)} />
      )}
    </>
  );
};

export default LvlCenter;