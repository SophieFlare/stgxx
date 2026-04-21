import React, { useState } from "react";

const COMMAND = "ssh sopo@terminal";

const SSHOverlay = ({ open, onClose, onSuccess }) => {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("AWAITING CONNECTION...");
  const [logs, setLogs] = useState([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const pushLog = (text) => {
    setLogs((prev) => [...prev.slice(-8), text]);
  };

  const fakeIP = () =>
    `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;

  const handleConnect = () => {
    if (loading) return;

    setLoading(true);
    setStatus("INITIALIZING...");
    pushLog("Injecting command packet...");

    setTimeout(() => {
      if (input.trim() !== COMMAND) {
        pushLog("Handshake rejected");
        setStatus("ACCESS DENIED ❌");
        setLoading(false);
        return;
      }

      pushLog("Key accepted");
      setStatus("AUTHENTICATING...");

      setTimeout(() => {
        pushLog(`Routing via node ${fakeIP()}`);
        pushLog(`Routing via node ${fakeIP()}`);
        setStatus("BYPASSING FIREWALL...");

        setTimeout(() => {
          pushLog("Firewall bypassed");
          pushLog("Establishing encrypted tunnel...");
          setStatus("ESTABLISHING LINK...");

          setTimeout(() => {
            setConnected(true);
            pushLog("Secure tunnel established ✔");
            setStatus("CONNECTION ESTABLISHED ✔");

            setTimeout(() => {
              onSuccess?.();   // 🔓 unlock NetCat
              onClose();       // close overlay
            }, 1200);

          }, 1000);
        }, 900);
      }, 800);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black font-mono text-red-400 overflow-hidden">

      {/* HEADER */}
      <div className="flex justify-between px-4 py-2 border-b border-red-600">
        <span className="tracking-widest">SSH_PROTOCOL_INTERFACE.exe</span>
        <button
          onClick={onClose}
          className="text-red-500 hover:text-red-300"
        >
          ✕
        </button>
      </div>

      {/* CONNECTION LINE */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <line
          x1="20%"
          y1="50%"
          x2="80%"
          y2="50%"
          stroke="red"
          strokeWidth="2"
          strokeDasharray="8 6"
          className="animate-pulse"
        />
      </svg>

      {/* MAIN */}
      <div className="h-full flex items-center justify-between px-16">

        {/* LEFT NODE */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-24 h-24 border border-red-500 flex items-center justify-center text-3xl animate-pulse">
            💻
          </div>
          <div className="text-xs opacity-60">LOCAL NODE</div>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center gap-4 w-[420px]">

          <div className="text-xs opacity-60 tracking-widest">
            {connected ? "SECURE LINK ACTIVE" : "ENCRYPTED CHANNEL LOCKED"}
          </div>

          <div
            className={`text-4xl transition-all ${
              connected
                ? "text-green-400 scale-125"
                : "text-red-500 animate-pulse"
            }`}
          >
            {connected ? "UNLOCKED" : "LOCKED"}
          </div>

          {/* INPUT */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading || connected}
            placeholder="paste ssh command..."
            className="bg-black border border-red-500 px-4 py-2 w-full text-center focus:outline-none focus:shadow-[0_0_15px_rgba(255,0,0,0.7)] disabled:opacity-40"
          />

          {/* BUTTON */}
          <button
            onClick={handleConnect}
            disabled={loading || connected}
            className="px-8 py-2 border border-red-500 hover:bg-red-500 hover:text-black transition disabled:opacity-40"
          >
            {loading ? "CONNECTING..." : "INITIATE LINK"}
          </button>

          {/* STATUS */}
          <div className="text-xs mt-2 tracking-wide animate-pulse">
            {status}
          </div>

          {/* PROGRESS BAR */}
          {loading && !connected && (
            <div className="w-full h-[4px] bg-red-900 overflow-hidden">
              <div className="h-full bg-red-500 animate-[pulse_1s_infinite] w-full"></div>
            </div>
          )}

          {/* LOGS */}
          <div className="w-full text-[10px] bg-black border border-red-900 p-2 h-[120px] overflow-hidden opacity-80">
            {logs.map((l, i) => (
              <div key={i} className="animate-pulse">
                &gt; {l}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT NODE */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-24 h-24 border border-red-500 flex items-center justify-center text-3xl animate-pulse">
            🖧
          </div>
          <div className="text-xs opacity-60">REMOTE SERVER</div>
        </div>

      </div>
    </div>
  );
};

export default SSHOverlay;