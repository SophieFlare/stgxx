import React, { useState } from "react";
import SopoMsgBox from "./ui/SopoMsgBox";
import NCBtn from "./NCBtn";

import Nmap  from "./algorithm/Nmap";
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


    
<div className="">
  <Nmap />
</div>
<div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50">
  <NCBtn
    unlocked={ncUnlocked}
    onOpen={() => console.log("open")}
  />
</div>
    </div>
  );
};

export default NetCat;