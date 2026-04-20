import React, { useState } from "react";
import TerminalLogs from "./TerminalLogs";
import TerminalBoot from "./TerminalBoot";

const UserTerminal = ({ setUserLogs, setSopoLogs }) => {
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

export default UserTerminal;