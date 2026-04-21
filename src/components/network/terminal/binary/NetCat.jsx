import React, {useState} from "react";
import SopoMsgBox from "./SopoMsgBox";
import BtnCC from "./BtnCC";
import NetCatTerminal from "./NetCatTerminal";
const NetCat = () => {
  const [netcatOpen, setNetcatOpen] = useState(false);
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

      {/* 🎮 ALL BUTTON LOGIC HERE */}
      <BtnCC />
<NetCatTerminal open={netcatOpen} onClose={() => setNetcatOpen(false)} />
    </div>
  );
};

export default NetCat;