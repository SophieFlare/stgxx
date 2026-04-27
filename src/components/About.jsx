import { useEffect, useState, useRef } from "react";
import "../styles/introduction.css";
import { initAllGlitch, update } from "../utils/helloWorld";
import akamePfp from "../assets/sopooooo.jpg";
import GlitchText from "./atoms/GlitchText";
import Scanner from "./ui/device/Scanner";

const About = () => {
  const [logs, setLogs] = useState([]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [username, setUsername] = useState("");

  const [virusTriggered, setVirusTriggered] = useState(false);
  const [flash, setFlash] = useState(false);
  const [warningFlash, setWarningFlash] = useState(false);
  const [panelActivated, setPanelActivated] = useState(true);

  // ✅ NEW VIRUS POPUPS
  const [virusPopups, setVirusPopups] = useState([]);

  const terminalRef = useRef(null);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput]);

  /* ---------------- BOOT LOGS ---------------- */
  useEffect(() => {
    initAllGlitch();
    update();

    const bootLines = [
      "[*] Initializing secure environment...",
      "[*] Loading cyber modules...",
      "[*] Establishing encrypted connection...",
      "[✓] Ports 22, 443 — OPEN",
      "[!] Port 8080 — FILTERED",
      "[*] Injecting red-core driver...",
      "[✓] System ready.",
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < bootLines.length) {
        setLogs((prev) => [...prev, bootLines[i]]);
        i++;
      } else clearInterval(interval);
    }, 250);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- VIRUS CHAOS ---------------- */
  useEffect(() => {
    if (!virusTriggered) return;

    const chaos = [
      "!! SECURITY BREACH DETECTED !!",
      `Unauthorized user: ${username || "unknown"}`,
      "Injecting defense protocol...",
      "██▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒",
      "Bypassing firewall...",
      "Accessing kernel memory...",
      "0xFF23A1 :: corruption detected",
      "0xFF23A2 :: override engaged",
      "SYSTEM ERROR: STACK OVERFLOW",
      "Attempting containment...",
      "Containment FAILED",
      "████ VIRUS.EXE EXECUTING ████",
      ">>> rewriting sectors...",
      ">>> injecting payload...",
      ">>> root access compromised",
      "ALERT ALERT ALERT ALERT",
      ".... .... .... ....",
      "purge --force --all",
      "Cleaning...",
      "Restoring system...",
      "System stabilized.",
    ];

    let i = 0;
    setTerminalOutput([]);

    const interval = setInterval(() => {
      if (i < chaos.length) {
        setTerminalOutput((prev) => [...prev, chaos[i]]);
        i++;
      } else clearInterval(interval);
    }, 120);

    return () => clearInterval(interval);
  }, [virusTriggered, username]);

  /* ---------------- AUTH ---------------- */
  const handleAuthentication = () => {
    if (!username) return;

    // 🔴 SINGLE FLASH ONLY
    setFlash(true);
    setWarningFlash(true);

    setTimeout(() => setFlash(false), 200);
    setTimeout(() => setWarningFlash(false), 800);

    setTimeout(() => {
      setTerminalOpen(true);
      setVirusTriggered(true);

      // 🔴 VIRUS POPUPS (2 RANDOM WINDOWS)
   setVirusPopups([
  {
    id: 1,
    text: "WARNING: UNKNOWN PROCESS DETECTED",
    x: Math.random() * 70 + "%",
    y: 30 + Math.random() * 50 + "%", // 👈 starts BELOW 30%
  },
  {
    id: 2,
    text: "MALWARE SIGNATURE FOUND IN MEMORY",
    x: Math.random() * 70 + "%",
    y: 30 + Math.random() * 50 + "%", // 👈 same rule
  },
]);
    }, 1000);
  };

  /* ---------------- FLOATING NODES ---------------- */
  const nodes = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 6 + 2,
  }));

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* FLOATING RED NODES */}
      {nodes.map((n) => (
        <div
          key={n.id}
          className="absolute rounded-full bg-[#ff0033] opacity-40 shadow-[0_0_10px_#ff0033]"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            width: `${n.size}px`,
            height: `${n.size}px`,
          }}
        />
      ))}

      {/* FLASH */}
      {flash && (
        <div className="fixed inset-0 bg-[#ff0033] opacity-60 pointer-events-none z-[9998]" />
      )}

      {/* WARNING */}
      {warningFlash && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none">
          <div className="text-[#ff0033] text-7xl font-mono animate-pulse">
            ⚠
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-start gap-12 relative z-10">

        {/* LEFT */}
        <div className="flex flex-col items-center md:items-start gap-5 md:w-1/3">
          <img
            src={akamePfp}
            className="rounded-full w-52 h-52 border-4 border-[#ff0033] shadow-[0_0_20px_#ff0033]"
          />

       <h1 className="text-5xl font-bold text-[#ff0033] whitespace-nowrap">
  <GlitchText>HELLO_WORLD.exe</GlitchText>
</h1>
<div className="glow-red flex flex-col space-y-3">
  <p className="font-mono text-[#ff0033]/80">
    → Networking Systems Initialized
  </p>

  <p className="font-mono text-[#ff0033]/80">
    → Programming Modules Active
  </p>

  <p className="font-mono text-[#ff0033]/80">
    → Secure Channel Established
  </p>
</div>
        </div>

        {/* RIGHT PANEL */}
        <div className="absolute right-10 top-20 flex flex-col items-center gap-6 w-[420px]">
          {panelActivated && (
            <div className="w-full p-4 bg-[#0c0000]/70 border border-[#ff0033] rounded-md">
              <input
                className="w-full bg-black/40 border border-[#ff0033] text-[#ff0033] px-3 py-2 font-mono"
                placeholder="username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <button
                onClick={handleAuthentication}
                className="w-full mt-3 py-2 bg-[#ff0033]/20 border border-[#ff0033] text-[#ff0033] font-mono"
              >
                Authenticate
              </button>
            </div>
          )}
        </div>

        {/* TERMINAL */}
        {terminalOpen && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[600px] bg-black border border-[#ff0033] shadow-[0_0_20px_#ff0033] font-mono text-[#ff0033] p-4 z-[10000]">
            <div className="flex justify-between mb-2 text-xs">
              <span>root@system :: VIRUS.EXE</span>
              <button onClick={() => setTerminalOpen(false)}>✕</button>
            </div>

            <div
              ref={terminalRef}
              className="h-60 overflow-y-auto text-sm space-y-1"
            >
              {terminalOutput.map((line, i) => (
                <p key={i} className="animate-pulse">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}

        <Scanner />

        {/* 🔴 VIRUS POPUPS */}
        {virusPopups.map((p) => (
          <div
            key={p.id}
            className="fixed w-[260px] bg-black border border-[#ff0033] text-[#ff0033] font-mono p-3 shadow-[0_0_20px_#ff0033] z-[99999]"
            style={{ top: p.y, left: p.x }}
          >
            <div className="flex justify-between text-xs mb-2">
              <span>VIRUS_ALERT.exe</span>
              <button
                onClick={() =>
                  setVirusPopups((prev) => prev.filter((x) => x.id !== p.id))
                }
              >
                ✕
              </button>
            </div>

            <p className="text-sm animate-pulse">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;