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

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
      pushLog("Clipboard injected ✔");
    } catch {
      pushLog("Clipboard access denied ❌");
    }
  };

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
              onSuccess?.();
              onClose();
            }, 1200);

          }, 900);
        }, 900);
      }, 800);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black font-mono text-red-400 overflow-hidden">

      {/* HEADER */}
      <div className="flex justify-between px-4 py-2 border-b border-red-600">
        <span className="tracking-widest">SSH_PROTOCOL_INTERFACE.exe</span>
        <button onClick={onClose} className="text-red-500 hover:text-red-300">
          ✕
        </button>
      </div>

      {/* 🔥 ENERGY LINK LINE */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[60%] h-[2px] bg-red-600 opacity-40 animate-pulse blur-sm" />
      </div>

      {/* MAIN */}
      <div className="h-full flex items-center justify-between px-16">

        {/* 💻 LEFT NODE */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-28 h-28 rounded-md border border-red-500 flex items-center justify-center text-3xl
            shadow-[0_0_25px_rgba(255,0,0,0.6)] animate-pulse">
            💻
          </div>
          <div className="text-xs opacity-60">LOCAL NODE</div>
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center gap-4 w-[420px]">

          <div className="text-xs opacity-60 tracking-widest">
            {connected ? "SECURE LINK ACTIVE" : "ENCRYPTED CHANNEL LOCKED"}
          </div>

          <div className={`text-4xl transition-all ${
            connected ? "text-green-400 scale-125" : "text-red-500 animate-pulse"
          }`}>
            {connected ? "UNLOCKED" : "LOCKED"}
          </div>

          {/* INPUT */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading || connected}
            placeholder="paste ssh command..."
            className="bg-black border border-red-500 px-4 py-2 w-full text-center"
          />

          {/* ACTION BUTTONS */}
          <div className="flex gap-2 w-full">

            <button
              onClick={handleConnect}
              disabled={loading || connected}
              className="flex-1 px-4 py-2 border border-red-500 hover:bg-red-500 hover:text-black"
            >
              {loading ? "CONNECTING..." : "INITIATE LINK"}
            </button>

            <button
              onClick={handlePaste}
              className="px-4 py-2 border border-red-700 hover:bg-red-700 hover:text-black"
            >
              PASTE
            </button>

          </div>

          {/* STATUS */}
          <div className="text-xs animate-pulse">{status}</div>

          {/* LOGS */}
          <div className="w-full text-[10px] bg-black border border-red-900 p-2 h-[120px] overflow-hidden opacity-80">
            {logs.map((l, i) => (
              <div key={i}>&gt; {l}</div>
            ))}
          </div>
        </div>

        {/* 🖧 RIGHT NODE */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-28 h-28 rounded-md border border-red-500 flex items-center justify-center text-3xl
            shadow-[0_0_25px_rgba(255,0,0,0.6)] animate-pulse">
            🖧
          </div>
          <div className="text-xs opacity-60">REMOTE SERVER</div>
        </div>

      </div>
    </div>
  );
};

export default SSHOverlay;