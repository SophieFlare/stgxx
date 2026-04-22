import React, { useEffect, useState } from "react";

const NetCat = ({ onClose }) => {
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("INITIALIZING RAW SOCKET CHANNEL...");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const messages = [
      "binding port 9000...",
      "establishing raw TCP stream...",
      "injecting packet buffer...",
      "syncing inbound/outbound channels...",
      "bypassing firewall filters...",
      "connection stabilizing..."
    ];

    let i = 0;

    const interval = setInterval(() => {
      if (i < messages.length) {
        setLogs((prev) => [...prev, messages[i]]);
        i++;
      } else {
        clearInterval(interval);
        setConnected(true);
        setStatus("RAW SOCKET ACTIVE ✔");
      }
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-cyan-400 font-mono flex items-center justify-center">

      <div className="w-[520px] border border-cyan-700 bg-black p-5 shadow-[0_0_40px_rgba(0,255,255,0.2)]">

        {/* HEADER */}
        <div className="text-xs tracking-widest opacity-70 mb-3">
          NETCAT://9000 RAW SOCKET INTERFACE
        </div>

        {/* STATUS */}
        <div className="text-lg mb-4">
          {connected ? "CONNECTED" : "CONNECTING..."}
        </div>

        {/* LOGS */}
        <div className="h-[180px] text-xs overflow-hidden border border-cyan-900 p-2 mb-4">
          {logs.map((l, i) => (
            <div key={i}>&gt; {l}</div>
          ))}
        </div>

        {/* FINAL STATE */}
        {connected && (
          <div className="text-green-400 text-sm animate-pulse mb-4">
            ✔ SYSTEM CHANNEL OPEN • DATA FLOW ACTIVE
          </div>
        )}

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="w-full border border-cyan-500 py-2 hover:bg-cyan-500 hover:text-black transition"
        >
          CLOSE SESSION
        </button>

      </div>
    </div>
  );
};

export default NetCat;