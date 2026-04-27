import React, { useState } from "react";

const AdminTerminal = ({ onClose, onSuccess }) => {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState([]);

  const handleCommand = () => {
    const cmd = input.trim().toLowerCase();

    setLogs((p) => [...p, `> ${cmd}`]);

if (cmd === "bypass666") {
  setLogs((p) => [...p, "ACCESS GRANTED ✔"]);

  sessionStorage.setItem("admin", "true");
  sessionStorage.setItem("loaded", "true");

  setTimeout(() => {
    window.location.href = "/home"; // 🔥 HARD REDIRECT FIX
  }, 400);
} else {
      setLogs((p) => [...p, "ACCESS DENIED ✖"]);
    }

    setInput("");
  };

return (
  <div className="fixed inset-0 flex items-center justify-center bg-black/90 z-[99999] font-mono">

    {/* background glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ff003322,transparent_60%)] animate-pulse" />

    <div className="relative w-[380px] border border-[#ff0033] bg-black/95 shadow-[0_0_40px_#ff0033] overflow-hidden rounded-md">

      {/* scanlines overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[repeating-linear-gradient(0deg,#ff0033_0px,#000_2px,#000_4px)]" />

      {/* HEADER */}
      <div className="flex justify-between items-center px-3 py-2 border-b border-[#ff0033]/40 bg-black/70">
        <span className="text-[#ff0033] text-xs tracking-widest">
          ADMIN_TERMINAL::ROOT ACCESS
        </span>

        <button
          onClick={onClose}
          className="text-[#ff0033] hover:text-white transition text-sm"
        >
          ✕
        </button>
      </div>

      {/* LOG AREA */}
      <div className="h-44 overflow-y-auto px-3 py-2 text-xs text-[#ff0033]/90 space-y-1">
        {logs.length === 0 && (
          <p className="opacity-40 animate-pulse">waiting for input...</p>
        )}

        {logs.map((l, i) => (
          <p
            key={i}
            className="leading-relaxed tracking-wide"
          >
            {l}
          </p>
        ))}
      </div>

      {/* INPUT AREA */}
      <div className="border-t border-[#ff0033]/40 flex items-center gap-2 px-2 py-2 bg-black/80">

        <span className="text-[#ff0033] text-xs">
          root@admin:~$
        </span>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none text-[#ff0033] text-xs placeholder:text-[#ff0033]/30"
          placeholder="enter command..."
        />

        <button
          onClick={handleCommand}
          className="text-xs px-2 py-[2px] border border-[#ff0033] text-[#ff0033] hover:bg-[#ff0033]/20 transition"
        >
          RUN
        </button>
      </div>

      {/* subtle bottom glow bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#ff0033] to-transparent animate-pulse" />
    </div>
  </div>
);
};

export default AdminTerminal;