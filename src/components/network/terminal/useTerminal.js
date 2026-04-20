import { useState } from "react";
import { commands } from "./commands";
import { emit } from "./eventBus";

export const useTerminal = () => {
  const [output, setOutput] = useState([
    "Network Terminal v3.0",
    "Type 'help' for commands",
  ]);

  const [input, setInput] = useState("");

  const runCommand = (cmd) => {
    const parts = cmd.trim().toLowerCase().split(" ");
    const base = parts[0];
    const arg = parts[1];

    if (base === "clear") {
      setOutput([]);
      return;
    }

    // 🔗 CONNECT TO SOPO (MUST BE HERE TOP LEVEL)
    if (base === "connecttosopo") {
      setOutput((prev) => [
        ...prev,
        "> connecttosopo",
        "Initializing connection...",
        "Routing through network...",
        "Signal sent to SOPO terminal.",
      ]);

      emit("CONNECT_SOPO", {
        from: "user-terminal",
        time: Date.now(),
      });

      return;
    }

    // 🛰 TRACE COMMAND
    if (base === "trace") {
      if (!arg) {
        setOutput((prev) => [
          ...prev,
          "> trace",
          "ERROR: missing IP address",
        ]);
        return;
      }

      const fakeTrace = [
        `Tracing route to ${arg}...`,
        "1  192.168.0.1  1ms",
        "2  10.0.0.1     5ms",
        "3  ISP NODE     12ms",
        "4  CORE ROUTER  18ms",
        `5  ${arg}  23ms`,
        "Trace complete.",
      ];

      setOutput((prev) => [...prev, `> trace ${arg}`, ...fakeTrace]);
      return;
    }

    // 📦 NORMAL COMMANDS
    if (commands[base]) {
      setOutput((prev) => [
        ...prev,
        `> ${cmd}`,
        ...commands[base](),
      ]);
    } else {
      setOutput((prev) => [
        ...prev,
        `> ${cmd}`,
        "ERROR: command not found",
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === "c") {
      setInput("");
      setOutput((prev) => [...prev, "^C"]);
    }

    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    }
  };

  return {
    output,
    input,
    setInput,
    handleKeyDown,
  };
};