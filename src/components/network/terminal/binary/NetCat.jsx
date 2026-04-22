import React, { useEffect, useState } from "react";
import SopoMsgBox from "./ui/SopoMsgBox";
import Nmap from "./algorithm/Nmap";
import LockedBtn from "./LockedBtn";

const NetCat = () => {
  const [lockedBtnUnlocked, setLockedBtnUnlocked] = useState(false);

  useEffect(() => {
    const unlock = () => {
      setLockedBtnUnlocked(true);
    };

    // 🔥 LISTEN for NC terminate
    window.addEventListener("nc:terminated", unlock);

    return () => {
      window.removeEventListener("nc:terminated", unlock);
    };
  }, []);

  const handleClick = () => {
    console.log("Unlocked button clicked");
  };

  return (
    <div className="absolute inset-0 font-mono">

      {/* BACKGROUND */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-red-700 text-[340px] opacity-30 animate-pulse">
          𑄝
        </div>
      </div>

      <SopoMsgBox />
      <Nmap />

      {/* LOCKED BUTTON */}
      <div className="absolute left-48 bottom-40">
        <LockedBtn
          unlocked={lockedBtnUnlocked}
          onClick={handleClick}
        />
      </div>

    </div>
  );
};

export default NetCat;