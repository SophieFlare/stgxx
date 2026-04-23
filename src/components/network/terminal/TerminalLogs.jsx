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
    <div className="w-full max-w-6xl mx-auto bg-black/95 border border-[#ff0033] shadow-[0_0_45px_rgba(255,0,51,0.6)] font-mono text-sm flex flex-col overflow-hidden relative">

      {/* subtle scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(255,0,51,0.15)_1px,transparent_1px)] bg-[size:100%_3px]" />

      {/* TOP BAR */}
      <div className="relative flex items-center justify-between px-4 py-2 border-b border-[#ff0033] bg-black/80 backdrop-blur-sm">
        <span className="text-[#ff0033] tracking-[0.3em] text-xs drop-shadow-[0_0_6px_#ff0033]">
          USER_TERMINAL.exe
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHelpWindow(true)}
            className="text-[#ff0033] border border-[#ff0033] px-2 py-0.5 text-xs 
            hover:bg-[#ff0033] hover:text-black transition shadow-[0_0_10px_#ff0033]"
          >
            ?
          </button>

          <button
            onClick={onClose}
            className="text-[#ff0033] border border-[#ff0033] px-2 py-0.5 text-xs 
            hover:bg-[#ff0033] hover:text-black transition shadow-[0_0_10px_#ff0033]"
          >
            ✕
          </button>
        </div>
      </div>

      {/* OUTPUT */}
      <div className="h-[480px] overflow-y-auto px-5 py-3 text-[#ff0033] space-y-1 bg-black/90 text-[11px] leading-[1.25] scrollbar-thin scrollbar-thumb-[#ff0033]/40">

        {/* faint glitch glow layer */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#ff0033_1px,transparent_1px)] bg-[size:4px_4px]" />

        {output.map((line, i) => (
          <p key={i} className="hover:text-white transition duration-100">
            {line}
          </p>
        ))}

        <div ref={bottomRef} />
      </div>

      {/* SUGGESTIONS */}
      {input && !awaitingPassword && (
        <div className="px-4 py-1 text-xs text-[#ff0033]/60 border-t border-[#ff0033]/40 bg-black/80 backdrop-blur-sm">
          {suggestions
            .filter((cmd) => cmd.startsWith(input.toLowerCase()))
            .slice(0, 5)
            .map((cmd, i) => (
              <span
                key={i}
                className="mr-3 text-[#ff0033] cursor-pointer hover:text-white transition drop-shadow-[0_0_6px_#ff0033]"
                onClick={() => setInput(cmd)}
              >
                {cmd}
              </span>
            ))}
        </div>
      )}

      {/* INPUT */}
      <div className="flex items-center px-5 py-2 border-t border-[#ff0033] bg-black/95 text-[11px] relative">

        {/* blinking prompt */}
        <span className="text-[#ff0033] mr-2 animate-pulse">$</span>

        <input
          type={awaitingPassword ? "password" : "text"}
          className="bg-transparent outline-none text-[#ff0033] w-full tracking-wide placeholder:text-[#ff0033]/40"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={
            awaitingPassword ? "enter password..." : "type command..."
          }
          autoFocus
        />

        {/* input glow line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#ff0033]/30 blur-[1px]" />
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