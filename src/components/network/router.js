export const createRouter = ({ setUserLogs, setSopoLogs }) => {
  const WAN_IP = "203.0.113.5";

  const routePacket = (msg, src = "192.168.0.2") => {
    const isLAN = msg.includes("192.168");

    // USER SIDE LOGS
    setUserLogs(prev => [...prev, "[ROUTER] packet received"]);

    setTimeout(() => {
      setUserLogs(prev => [
        ...prev,
        isLAN ? "[ROUTER] LAN route" : "[ROUTER] WAN route"
      ]);
    }, 200);

    // NAT (only for WAN)
    if (!isLAN) {
      setTimeout(() => {
        setUserLogs(prev => [
          ...prev,
          `[NAT] ${src} → ${WAN_IP}`
        ]);
      }, 400);
    }

    // FORWARD TO ISP
    setTimeout(() => {
      setUserLogs(prev => [...prev, "[ISP] forwarding..."]);
    }, 600);

    // ARRIVE TO SOPO TERMINAL
    setTimeout(() => {
      setSopoLogs(prev => [
        ...prev,
        "[ISP] packet arrived",
        `[CLIENT] ${msg}`
      ]);
    }, 1000);
  };

  return { routePacket };
};