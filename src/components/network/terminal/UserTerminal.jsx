import React, { useState, useEffect, useRef } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";
import BinaryOverlay from "./binary/components/BinaryOverlay";
import BinaryWindow from "./binary/components/BinaryWindow";

const UserTerminal = ({ onClose, booted, setBooted }) => {
  const booting = !booted;

  const [binaryActive, setBinaryActive] = useState(false);
  const [showBinaryWindow, setShowBinaryWindow] = useState(false);

  const hasBootedRef = useRef(false);

  useEffect(() => {
    if (booted || hasBootedRef.current) return;
    hasBootedRef.current = true;
  }, [booted]);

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

      {/* BOOT */}
      {booting ? (
        <TerminalBoot
          onFinish={() => {
            setBinaryActive(false);
            setBooted(true); // ✅ ONLY THIS MATTERS
          }}
        />
      ) : (
        <TerminalLogs onClose={onClose} />
      )}

      {/* CHAOS OVERLAY */}
      {binaryActive && <BinaryOverlay />}

      {/* POPUP WINDOW */}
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