import React, { useState } from "react";
import SopoMsgBox from "./ui/SopoMsgBox";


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


    
<Nmap />
    </div>
  );
};

export default NetCat;