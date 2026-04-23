import React, { useState, useEffect } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";
import BinaryOverlay from "./binary/components/BinaryOverlay";
import BinaryWindow from "./binary/components/BinaryWindow";

const UserTerminal = ({ onClose, booted, setBooted }) => {
  // ✅ controlled by parent
  const [booting, setBooting] = useState(!booted);

  const [binaryActive, setBinaryActive] = useState(false);
  const [showBinaryWindow, setShowBinaryWindow] = useState(false);

  useEffect(() => {
    window.__triggerBinaryChaos = () => {
      setBinaryActive(true);

      setTimeout(() => {
        setShowBinaryWindow(true);
      }, 1500);
    };

    window.__openBinaryWindow = () => {
      setShowBinaryWindow(true);
    };

    return () => {
      delete window.__triggerBinaryChaos;
      delete window.__openBinaryWindow;
    };
  }, []);

  return (
    <div className="relative">

      {booting ? (
        <TerminalBoot
          onFinish={() => {
            setBooting(false);
            setBinaryActive(false);
            setBooted(true); // ✅ persist in RootPanel
          }}
        />
      ) : (
        <TerminalLogs onClose={onClose} />
      )}

      {binaryActive && <BinaryOverlay />}

      {showBinaryWindow && (
        <BinaryWindow
          onClose={() => {
            setShowBinaryWindow(false);
            onClose?.();
            window.__showInbox?.();
          }}
        />
      )}
    </div>
  );
};

export default UserTerminal;