import React, { useState, useEffect } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";
import BinaryOverlay from "./BinaryOverlay";
import BinaryWindow from "./BinaryWindow";

const UserTerminal = ({ onClose }) => {
  const [booting, setBooting] = useState(true);
  const [binaryActive, setBinaryActive] = useState(false);
  const [showBinaryWindow, setShowBinaryWindow] = useState(false);

  // 🔥 bridge for boot-triggered chaos
  useEffect(() => {
    window.__triggerBinaryChaos = () => {
      setBinaryActive(true);
    };

    window.__openBinaryWindow = () => {
      setShowBinaryWindow(true);
    };
  }, []);

  return (
    <div className="relative">

      {/* BOOT OR TERMINAL */}
      {booting ? (
        <TerminalBoot
          onFinish={() => {
            setBooting(false);
            setBinaryActive(false);
          }}
        />
      ) : (
        <TerminalLogs onClose={onClose} />
      )}

      {/* 🌊 BACKGROUND BINARY RAIN */}
      {binaryActive && <BinaryOverlay />}

      {/* 🪟 POPUP BINARY WINDOW */}
      {showBinaryWindow && (
        <BinaryWindow onClose={() => setShowBinaryWindow(false)} />
      )}

    </div>
  );
};

export default UserTerminal;