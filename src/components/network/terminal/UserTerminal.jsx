import React, { useState, useEffect } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";
import BinaryOverlay from "./binary/components/BinaryOverlay";
import BinaryWindow from "./binary/components/BinaryWindow";

const UserTerminal = ({ onClose }) => {
  const [booting, setBooting] = useState(true);
  const [binaryActive, setBinaryActive] = useState(false);
  const [showBinaryWindow, setShowBinaryWindow] = useState(false);

  useEffect(() => {
    window.__triggerBinaryChaos = () => {
      setBinaryActive(true);

      // 💀 AFTER OVERLAY MOMENT → spawn window
      setTimeout(() => {
        setShowBinaryWindow(true);
      }, 1500); // ⬅️ match your overlay feel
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

      {/* 🌊 BINARY RAIN (UNCHANGED — YOU LIKE TIMING) */}
      {binaryActive && <BinaryOverlay />}

      {/* 🪟 WINDOW APPEARS AFTER OVERLAY RUNS */}
      {showBinaryWindow && (
        <BinaryWindow onClose={() => setShowBinaryWindow(false)} />
      )}

    </div>
  );
};

export default UserTerminal;