import React, { useEffect, useRef } from "react";
import { useTerminal } from "./useTerminal";
import GlitchText from "../../atoms/GlitchText";
import HelpWindow from "./HelpWindow";

const TerminalLogs = ({ onSend }) => {
  const { output, input, setInput, handleKeyDown } = useTerminal();

  const [showHelpWindow, setShowHelpWindow] = React.useState(false);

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

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  // ENTER HANDLER
  const handleKey = (e) => {
    handleKeyDown(e);

    if (e.key === "Enter" && input.trim() !== "") {
      if (onSend) onSend(input);
      setInput("");
    }
  };

  return (
    <>
      <div className="bg-black/80 border border-[#ff0033] p-3 font-mono text-xs sm:text-sm w-[100%] shadow-[0_0_20px_#ff0033] rounded-lg animate-[fadeIn_0.3s_ease]">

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

      {/* HELP WINDOW */}
      <HelpWindow
        show={showHelpWindow}
        onClose={() => setShowHelpWindow(false)}
      />
    </>
  );
};

export default TerminalLogs;