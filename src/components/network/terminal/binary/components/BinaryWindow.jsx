import React from "react";
import BinaryStreams from "./BinaryStreams";
import NetworkMap from "./NetworkMap";
import NetCat from "../NetCat";
import TerminalBG from "../ui/TerminalBG";


const BinaryWindow = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">

      {/* 🔴 BACKGROUND */}
      <TerminalBG />

 

      {/* 🌐 MAIN CONTENT LAYER */}
      <div className="relative w-full h-full z-10">

        <NetworkMap />
        <BinaryStreams />
     <NetCat onClose={onClose} />

      </div>

    </div>
  );
};

export default BinaryWindow;