let isConnected = false;

let setUserLogsRef = null;
let setSopoLogsRef = null;

export const createCable = ({ setUserLogs, setSopoLogs }) => {
  setUserLogsRef = setUserLogs;
  setSopoLogsRef = setSopoLogs;

  const execute = (input) => {
    const cmd = input.toLowerCase().trim();

    console.log("CABLE EXECUTE:", cmd);

    if (cmd === "connectst") {
      isConnected = true;

      setUserLogsRef?.((p) => [...p, "[CABLE] connecting..."]);

      setTimeout(() => {
        setSopoLogsRef?.((p) => [...p, "[NETWORK] USER CONNECTED"]);
      }, 300);

      return;
    }

    if (!isConnected) {
      setUserLogsRef?.((p) => [
        ...p,
        "[ERROR] No connection. Type 'connectst'",
      ]);
      return;
    }

    setSopoLogsRef?.((p) => [...p, `[USER] ${input}`]);
  };

  return { execute };
};