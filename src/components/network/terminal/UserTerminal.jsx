import React, { useState } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";
import { createCable } from "../cable.js";

const UserTerminal = ({ setUserLogs, setSopoLogs }) => {
  const [booting, setBooting] = useState(true);

  // SINGLE shared cable
  const [cable] = useState(() =>
    createCable({
      setUserLogs,
      setSopoLogs,
    })
  );

  const handleSend = (input) => {
    cable.execute(input);
  };

  return (
    <div>
      {booting ? (
        <TerminalBoot onFinish={() => setBooting(false)} />
      ) : (
        <TerminalLogs onSend={handleSend} />
      )}
    </div>
  );
};

export default UserTerminal;