import { useState } from "react";
import { commands } from "./commands";
import { emit } from "./eventBus";

export const useTerminal = () => {
  const [output, setOutput] = useState([
    "›Network Terminal v3.0",
    "›Type 'help' for commands",
  ]);

  const [input, setInput] = useState("");

  // 🔐 NEW: password mode
  const [awaitingPassword, setAwaitingPassword] = useState(false);

  const runCommand = (cmd) => {
    const parts = cmd.trim().toLowerCase().split(" ");
    const base = parts[0];
    const arg = parts[1];

    // 🔐 HANDLE PASSWORD FIRST (highest priority)
    if (awaitingPassword) {
      setOutput((prev) => [...prev, "> ********"]);

      if (cmd === "python80") {
        setOutput((prev) => [
          ...prev,
          "AUTH SUCCESS",
          "Establishing secure channel...",
          "Access granted.",
        ]);

        emit("CONNECT_SOPO", {
          from: "user-terminal",
          time: Date.now(),
        });
      } else {
        setOutput((prev) => [
          ...prev,
          "AUTH FAILED",
          "Connection terminated.",
        ]);
      }

      setAwaitingPassword(false);
      return;
    }

    if (base === "clear") {
      setOutput([]);
      return;
    }

    // 🔗 SSH WITH PASSWORD FLOW (MODIFIED)
    if (base === "ssh" && arg === "sopo@terminal") {
      setOutput((prev) => [
        ...prev,
        "> ssh sopo@terminal",
        "Initializing connection...",
        "Routing through network...",
        "password:",
      ]);

      setAwaitingPassword(true); // 👈 WAIT FOR PASSWORD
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

    // 📦 NORMAL COMMANDS (UNCHANGED)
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
    awaitingPassword, // 👈 expose for UI (optional)
  };
};