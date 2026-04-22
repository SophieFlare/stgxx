import React, { useState } from "react";
import SopoMsgBox from "./ui/SopoMsgBox";
import Nmap from "./algorithm/Nmap";
import NC from "./algorithm/modules/NC";
import NCBtn from "./NCBtn";

const NetCat = () => {
  const [netcatOpen, setNetcatOpen] = useState(false);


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

     

      {/* BUTTON */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50">
        <NCBtn
          
        />
      </div>

    </div>
  );
};

export default NetCat;