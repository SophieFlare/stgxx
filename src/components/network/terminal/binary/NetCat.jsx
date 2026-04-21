import React, { useState } from "react";
import SopoMsgBox from "./SopoMsgBox";
import BtnCC from "./BtnCC";
import NetCatTerminal from "./NetCatTerminal";

import Algorithm  from "./Algorithm";
const NetCat = () => {
  const [netcatOpen, setNetcatOpen] = useState(false);
  const [ncUnlocked, setNcUnlocked] = useState(false);
  const [sshUnlocked, setSshUnlocked] = useState(false);
  const [sshOpen, setSshOpen] = useState(false);
  const [decryptOpen, setDecryptOpen] = useState(false);
  const [algoOpen, setAlgoOpen] = useState(false);
  return (
    <div className="absolute inset-0 font-mono">

      {/* 🐱 CAT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-red-700 text-[340px] drop-shadow-[0_0_30px_rgba(255,0,0,0.9)] animate-pulse select-none">
          𑄝
        </div>
      </div>

      {/* 💬 MESSAGE BOX */}
      <SopoMsgBox />

      {/* 🎮 BUTTON CONTROL CENTER */}
      <BtnCC
        ncUnlocked={ncUnlocked}
        setNcUnlocked={setNcUnlocked}
        setNetcatOpen={setNetcatOpen}
        sshUnlocked={sshUnlocked}
        setSshUnlocked={setSshUnlocked}
        sshOpen={sshOpen}
        setSshOpen={setSshOpen}
        decryptOpen={decryptOpen}
        setDecryptOpen={setDecryptOpen}
      />

      {/* 🧠 FINAL TERMINAL */}
      <NetCatTerminal
        open={netcatOpen}
        onClose={() => setNetcatOpen(false)}
      />
<Algorithm />
    </div>
  );
};

export default NetCat;