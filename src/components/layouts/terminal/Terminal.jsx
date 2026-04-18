import React, { useState } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";

const Terminal = () => {
  const [booting, setBooting] = useState(true);

  return (
    <div>
      {booting ? (
        <TerminalBoot onFinish={() => setBooting(false)} />
      ) : (
        <TerminalLogs />
      )}
    </div>
  );
};

export default Terminal;