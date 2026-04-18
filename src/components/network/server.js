export const handleServer = (packet, setSopoLogs) => {
  setSopoLogs(prev => [
    ...prev,
    "[SERVER] processing request...",
    `[CLIENT DATA] ${packet.payload}`,
  ]);

  // fake response
  setTimeout(() => {
    setSopoLogs(prev => [
      ...prev,
      "[SERVER] response sent"
    ]);
  }, 500);
};