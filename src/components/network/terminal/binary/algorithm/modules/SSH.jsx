import React, { useState } from "react";

const COMMAND = "ssh sopo@terminal";

const SSHOverlay = ({ onClose, onNext }) => {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("AWAITING CONNECTION...");
  const [logs, setLogs] = useState([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const pushLog = (text) => {
    setLogs((prev) => [...prev.slice(-10), text]);
  };

  const fakeIP = () =>
    `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
      pushLog("clipboard injected ✔");
    } catch {
      pushLog("clipboard access denied ❌");
    }
  };

  const handleConnect = () => {
    if (loading) return;

    setLoading(true);
    setStatus("INITIALIZING SECURE CHANNEL...");
    pushLog("packet injection started...");

    setTimeout(() => {
      if (input.trim() !== COMMAND) {
        pushLog("handshake rejected");
        setStatus("ACCESS DENIED ❌");
        setLoading(false);
        return;
      }

      pushLog("key validated ✔");
      setStatus("AUTHENTICATING...");

      setTimeout(() => {
        pushLog(`routing node ${fakeIP()}`);
        pushLog(`routing node ${fakeIP()}`);
        setStatus("BYPASSING FIREWALL...");

        setTimeout(() => {
          pushLog("firewall bypass complete");
          pushLog("establishing encrypted tunnel...");
          setStatus("ESTABLISHING SECURE LINK...");

          setTimeout(() => {
            setConnected(true);
            pushLog("secure channel established ✔");
            setStatus("CONNECTION ACTIVE ✔");
            setLoading(false);
          }, 900);
        }, 900);
      }, 800);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-red-400 font-mono flex items-center justify-center overflow-hidden">

      {/* BACKGROUND GLOW LINES */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[1px] h-full left-1/2 bg-red-600 opacity-20 animate-pulse" />
        <div className="absolute w-full h-[1px] top-1/2 bg-red-600 opacity-10 animate-pulse" />
      </div>

      {/* MAIN WINDOW */}
      <div className="w-[900px] h-[520px] border border-red-700 bg-black/80 backdrop-blur-xl shadow-[0_0_80px_rgba(255,0,0,0.25)] flex flex-col">

        {/* HEADER */}
        <div className="flex justify-between px-4 py-2 border-b border-red-800 text-xs tracking-widest">
          <span>SSH://SECURE_TUNNEL_INTERFACE</span>
          <button onClick={onClose} className="hover:text-red-200">
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="flex flex-1">

          {/* LEFT NODE */}
          <div className="w-1/4 flex flex-col items-center justify-center gap-3 border-r border-red-900">
            <div className="w-24 h-24 rounded-full border border-red-500 flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(255,0,0,0.5)] animate-pulse">
              💻
            </div>
            <div className="text-xs opacity-60">LOCAL NODE</div>
          </div>

          {/* CENTER TERMINAL */}
          <div className="flex-1 p-4 flex flex-col gap-3">

            {/* STATUS */}
            <div className="text-sm">
              <span className={connected ? "text-green-400" : "text-red-400"}>
                {status}
              </span>
            </div>

            {/* CONNECTION STATE */}
            <div className={`text-3xl transition-all ${
              connected ? "text-green-400" : "text-red-500 animate-pulse"
            }`}>
              {connected ? "LINK ESTABLISHED" : "LOCKED"}
            </div>

            {/* INPUT */}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading || connected}
              placeholder="enter secure command..."
              className="bg-black border border-red-700 px-3 py-2 w-full text-center"
            />

            {/* ACTIONS */}
            <div className="flex gap-2">

              <button
                onClick={handleConnect}
                disabled={loading || connected}
                className="flex-1 border border-red-500 py-2 hover:bg-red-500 hover:text-black transition"
              >
                {loading ? "CONNECTING..." : "INITIATE LINK"}
              </button>

              <button
                onClick={handlePaste}
                className="border border-red-700 px-4 hover:bg-red-700 hover:text-black transition"
              >
                PASTE
              </button>

            </div>

            {/* LOGS */}
            <div className="flex-1 border border-red-900 p-2 text-[10px] overflow-hidden opacity-80 bg-black/40">
              {logs.map((l, i) => (
                <div key={i}>&gt; {l}</div>
              ))}
            </div>

            {/* NEXT LVL (ONLY WHEN CONNECTED) */}
            {connected && (
              <button
                onClick={onNext}
                className="border border-green-500 text-green-400 py-2 hover:bg-green-500 hover:text-black transition"
              >
                DNS:53 >>
              </button>
            )}

          </div>

          {/* RIGHT NODE */}
          <div className="w-1/4 flex flex-col items-center justify-center gap-3 border-l border-red-900">
            <div className="w-24 h-24 rounded-full border border-red-500 flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(255,0,0,0.5)] animate-pulse">
              🖧
            </div>
            <div className="text-xs opacity-60">REMOTE SERVER</div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SSHOverlay;