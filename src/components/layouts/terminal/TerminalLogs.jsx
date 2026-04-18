import React, { useState, useEffect, useRef } from "react";
import { useTerminal } from "./useTerminal";
import GlitchText from "../../atoms/GlitchText";
import HelpWindow from "./HelpWindow";
import { useSocket } from "../../server/useSocket";

const TerminalLogs = () => {
  const { output, input, setInput, handleKeyDown } = useTerminal();
  const { sendMessage } = useSocket(); // ✅ SOCKET HERE

  const [open, setOpen] = useState(false);
  const [showHelpWindow, setShowHelpWindow] = useState(false);
  const [ready, setReady] = useState(false);

  const bottomRef = useRef(null);

  const suggestions = [
    "help",
    "ping",
    "netstat",
    "route",
    "whoami",
    "ipconfig",
    "trace",
  ];

  // simulate boot delay
  useEffect(() => {
    setTimeout(() => setReady(true), 1500);
  }, []);

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  // ENTER HANDLER (THIS IS THE FIX 🔥)
  const handleKey = (e) => {
    handleKeyDown(e);

    if (e.key === "Enter" && input.trim() !== "") {
      sendMessage(input); // send to server
    }
  };

  // ================= CLOSED STATE =================
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-50 text-[#ff0033] border border-[#ff0033] px-3 py-1 text-xs font-mono
        animate-pulse shadow-[0_0_10px_#ff0033] hover:shadow-[0_0_20px_#ff0033]"
      >
        {ready ? "OPEN TERMINAL" : "INITIALIZING..."}
      </button>
    );
  }

  // ================= OPEN TERMINAL =================
  return (
    <>
      <div className="fixed bottom-4 left-4 z-50 bg-black/80 border border-[#ff0033] p-3 font-mono text-xs sm:text-sm w-[90%] sm:w-[500px] shadow-[0_0_20px_#ff0033] rounded-lg animate-[fadeIn_0.3s_ease]">

        {/* HEADER */}
        <div className="flex justify-between text-[#ff0033] mb-2">
          <span>USER_TERMINAL.exe</span>

          <div className="flex gap-2">
            <button
              onClick={() => setShowHelpWindow(true)}
              className="border border-[#ff0033] px-2 text-xs"
            >
              ?
            </button>

            <button onClick={() => setOpen(false)}>✕</button>
          </div>
        </div>

        {/* OUTPUT */}
        <div className="h-40 overflow-y-auto text-[#ff0033]">
          {output.map((line, i) => (
            <p key={i}>
              <GlitchText>{line}</GlitchText>
            </p>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* SUGGESTIONS */}
        {input && (
          <div className="text-xs text-gray-400 mb-1">
            {suggestions
              .filter((cmd) => cmd.startsWith(input.toLowerCase()))
              .slice(0, 4)
              .map((cmd, i) => (
                <span key={i} className="mr-2 text-red-400">
                  {cmd}
                </span>
              ))}
          </div>
        )}

        {/* INPUT */}
        <div className="flex items-center mt-2">
          <span className="text-[#ff0033]">$</span>

          <input
            className="bg-transparent outline-none text-[#ff0033] w-full ml-2"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="type command..."
            autoFocus
          />
        </div>

      </div>

      {/* HELP */}
      <HelpWindow
        show={showHelpWindow}
        onClose={() => setShowHelpWindow(false)}
      />
    </>
  );
};

export default TerminalLogs;