export const createConnection = ({
  setUserLogs,
  setSopoLogs,
  isConnected,
  setIsConnected,
}) => {
  const fakeIP = "192.168.0.42";
  const port = "8080";

  const execute = (input) => {
    const cmd = input.toLowerCase().trim();

    setUserLogs((p) => [...p, `$ ${input}`]);

    // CONNECT
    if (cmd === "connectsopo") {
      if (isConnected) return;

      setIsConnected(true);

      setUserLogs((p) => [...p, "[CLIENT] connecting..."]);

      setTimeout(() => {
        setSopoLogs((p) => [...p, "[NETWORK] resolving host..."]);
      }, 200);

      setTimeout(() => {
        setSopoLogs((p) => [...p, `[NETWORK] connected ${fakeIP}:${port}`]);
      }, 500);

      setTimeout(() => {
        setSopoLogs((p) => [...p, "[SERVER] handshake complete"]);
      }, 800);

      return;
    }

    if (!isConnected) {
      setUserLogs((p) => [
        ...p,
        "[ERROR] Not connected. Use connectsopo",
      ]);
      return;
    }

    // SIMPLE COMMANDS
    if (cmd === "ping") {
      setSopoLogs((p) => [...p, `PING ${fakeIP}`]);

      setTimeout(() => {
        setSopoLogs((p) => [...p, "Reply: 32ms"]);
      }, 300);

      return;
    }

    if (cmd === "help") {
      setSopoLogs((p) => [...p, "help, ping, status"]);
      return;
    }

    setSopoLogs((p) => [
      ...p,
      `bash: command not found: ${input}`,
    ]);
  };

  return { execute };
};