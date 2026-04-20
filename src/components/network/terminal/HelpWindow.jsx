import React from "react";

const HelpWindow = ({ show, onClose }) => {
  if (!show) return null;

  return (
<div className="fixed bottom-4 right-6 z-50 w-[90%] sm:w-[420px] bg-black border border-[#ff0033] p-4 font-mono text-xs sm:text-sm shadow-[0_0_20px_#ff0033]">
      {/* HEADER */}
      <div className="flex justify-between text-[#ff0033] mb-3">
        <span>NETWORK_HELP_TERMINAL.exe</span>

        <button onClick={onClose}>
          ✕
        </button>
      </div>

      {/* CONTENT */}
      <div className="text-gray-300 space-y-3">

        {/* SYSTEM */}
        <div>
          <p className="text-[#ff0033] mb-1">SYSTEM COMMANDS</p>
          <p><span className="text-red-400">help</span> → show all commands</p>
          <p><span className="text-red-400">clear</span> → clear terminal screen</p>
          <p><span className="text-red-400">whoami</span> → current user info</p>
        </div>

        {/* NETWORK */}
        <div>
          <p className="text-[#ff0033] mb-1">NETWORK TOOLS</p>
          <p><span className="text-red-400">ipconfig</span> → show IP configuration</p>
          <p><span className="text-red-400">ping</span> → test connection latency</p>
          <p><span className="text-red-400">netstat</span> → active connections</p>
          <p><span className="text-red-400">route</span> → routing table</p>
          <p><span className="text-red-400">trace &lt;ip&gt;</span> → trace network path</p>
        </div>

        {/* EXAMPLES */}
        <div>
          <p className="text-[#ff0033] mb-1">EXAMPLES</p>
          <p className="text-gray-400">trace 8.8.8.8</p>
          <p className="text-gray-400">ping</p>
          <p className="text-gray-400">ipconfig</p>
        </div>

        {/* TIP */}
        <div className="text-gray-500 pt-2 border-t border-[#ff0033]/30">
          Tip: Commands simulate real network behavior (LAN / WAN / routing)
        </div>

      </div>
    </div>
  );
};

export default HelpWindow;