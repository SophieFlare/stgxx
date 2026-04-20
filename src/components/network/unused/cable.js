let isConnected = false;

export const createCable = ({
  setUserLogs,
  setSopoLogs,
  setIsConnected,
}) => {
  const execute = (input) => {
    const cmd = input.toLowerCase().trim();

    setUserLogs((p) => [...p, `$ ${input}`]);

    if (cmd === "connectsopo") {
      isConnected = true;
      setIsConnected(true);

      setUserLogs((p) => [...p, "[CLIENT] connecting..."]);

      setTimeout(() => {
        setSopoLogs((p) => [...p, "[SERVER] handshake complete"]);
      }, 500);

      return;
    }

    if (!isConnected) {
      setUserLogs((p) => [...p, "[ERROR] not connected"]);
      return;
    }

    setSopoLogs((p) => [...p, `[CLIENT] ${input}`]);
  };

  return { execute };
};