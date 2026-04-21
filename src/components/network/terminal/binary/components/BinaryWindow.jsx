import React from "react";
import BinaryStreams from "./BinaryStreams";
import NetworkMap from "./NetworkMap";
import NetCat from "../NetCat";
import TerminalBG from "../ui/TerminalBG";
import Header from "../ui/Header";

const BinaryWindow = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">

      {/* 🔴 BACKGROUND */}
      <TerminalBG />

      {/* 🔝 HEADER */}
      <Header onClose={onClose} />

      {/* 🌐 MAIN CONTENT LAYER */}
      <div className="relative w-full h-full z-10">

        <NetworkMap />
        <BinaryStreams />
        <NetCat />

      </div>

    </div>
  );
};

export default BinaryWindow;