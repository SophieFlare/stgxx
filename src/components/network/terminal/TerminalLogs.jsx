import React, { useEffect, useRef, useState } from "react";
import { useTerminal } from "./useTerminal";
import GlitchText from "../../atoms/GlitchText";
import HelpWindow from "./HelpWindow";

const TerminalLogs = ({ onClose }) => {
  // ✅ ALL hooks at top (order NEVER changes)
  const {
    output,
    input,
    setInput,
    handleKeyDown,
    awaitingPassword,
  } = useTerminal();

  const [showHelpWindow, setShowHelpWindow] = useState(false);
  const bottomRef = useRef(null);

  const suggestions = [
    "help",
    "ping",
    "netstat",
    "route",
    "whoami",
    "ipconfig",
    "trace",
    "ssh sopo@terminal",
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  // ✅ NO hooks below this point

  const handleKey = (e) => {
    if (e.key === "Enter") {
      if (!input.trim()) return;
      handleKeyDown(e);
    }
  };

  return (
    <>
      <div className="w-full max-w-6xl mx-auto bg-black/90 border border-red-600 shadow-[0_0_35px_#ff0033] font-mono text-sm flex flex-col overflow-hidden">
        
        {/* TOP BAR */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-red-700 bg-black/60">
          <span className="text-[#ff0033] tracking-widest text-xs">
            USER_TERMINAL.exe
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowHelpWindow(true)}
              className="text-red-400 border border-red-600 px-2 py-0.5 text-xs hover:bg-red-600 hover:text-black transition"
            >
              ?
            </button>

            <button
              onClick={onClose}
              className="text-red-400 border border-red-600 px-2 py-0.5 text-xs hover:bg-red-600 hover:text-black transition"
            >
              x
            </button>
          </div>
        </div>

        {/* OUTPUT */}
        <div className="h-[480px] overflow-y-auto px-5 py-3 text-red-400 space-y-1 bg-black/80 text-[11px] leading-[1.2]">
          {output.map((line, i) => (
            <p key={i}>
              <GlitchText>{line}</GlitchText>
            </p>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* ✅ suggestions (no hook inside) */}
        {input && !awaitingPassword && (
          <div className="px-4 py-1 text-xs text-gray-500 border-t border-red-900 bg-black/70">
            {suggestions
              .filter((cmd) => cmd.startsWith(input.toLowerCase()))
              .slice(0, 5)
              .map((cmd, i) => (
                <span
                  key={i}
                  className="mr-3 text-red-400 cursor-pointer hover:text-red-200"
                  onClick={() => setInput(cmd)}
                >
                  {cmd}
                </span>
              ))}
          </div>
        )}

        {/* INPUT */}
        <div className="flex items-center px-5 py-2 border-t border-red-700 bg-black/90 text-[11px]">
          <span className="text-red-500 mr-2">$</span>

          <input
            type={awaitingPassword ? "password" : "text"}
            className="bg-transparent outline-none text-red-400 w-full"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={
              awaitingPassword ? "enter password..." : "type command..."
            }
            autoFocus
          />
        </div>
      </div>

      <HelpWindow
        show={showHelpWindow}
        onClose={() => setShowHelpWindow(false)}
      />
    </>
  );
};

export default TerminalLogs;