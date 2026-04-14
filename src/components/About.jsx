import { useEffect, useState, useRef } from "react";
import "../styles/introduction.css";
import { initAllGlitch, update } from "../utils/helloWorld";
import akamePfp from "../assets/scarlet.jpg";
import GlitchText from "./atoms/GlitchText";

const About = () => {
  const [logs, setLogs] = useState([]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [username, setUsername] = useState("");
  const [virusTriggered, setVirusTriggered] = useState(false);
  const [flash, setFlash] = useState(false);
  const [virusPopup, setVirusPopup] = useState(false);
  const [panelActivated, setPanelActivated] = useState(false);
  const [scannerActive, setScannerActive] = useState(false);

  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput]);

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
      "[✓] System ready. Welcome to the portfolio mainframe.",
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

  useEffect(() => {
    if (!virusTriggered) return;

    const script = [
      "!! SECURITY BREACH DETECTED !!",
      `Unauthorized user: ${username || "unknown"}`,
      "Injecting defense protocol...",
      "Attempting system lockdown...",
      "Lockdown failed.",
      "Deploying counter-virus payload...",
      "█ VIRUS.EXE RUNNING █",
      "",
      "┌──(system㉿root)-[~/]",
      "└─$ ./purge --force",
      "Cleaning corrupted sectors...",
      "Restoring red-core firewall...",
      "System recovered successfully.",
    ];

    let i = 0;
    setTerminalOutput([]);

    const interval = setInterval(() => {
      if (i < script.length) {
        setTerminalOutput((prev) => [...prev, script[i]]);
        i++;
      } else clearInterval(interval);
    }, 160);

    return () => clearInterval(interval);
  }, [virusTriggered]);

  const nodes = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 6 + 2,
  }));

  const handleAuthentication = () => {
    if (!username) return;

    setFlash(true);
    setTimeout(() => setFlash(false), 150);

    setVirusPopup(true);
    setTimeout(() => {
      setVirusPopup(false);
      setTerminalOpen(true);
    }, 2000);

    setTimeout(() => setVirusTriggered(true), 2200);
  };

  return (
    <section id="about" className="hello-world relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {nodes.map((n) => (
        <div
          key={n.id}
          className="absolute rounded-full bg-[#ff0033] opacity-50 hover:opacity-100 shadow-[0_0_10px_#ff0033] transition-all"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            width: `${n.size}px`,
            height: `${n.size}px`,
          }}
        />
      ))}

      {flash && (
        <div className="fixed inset-0 bg-[#ff0033] opacity-80 animate-flash pointer-events-none z-[9999]"></div>
      )}

      {virusPopup && (
        <div className="fixed inset-0 flex justify-center items-center z-[9998]">
          <div className="bg-[#1a0000] border border-[#ff0033] p-10 rounded-xl shadow-[0_0_20px_#ff0033] text-center">
            <h1 className="text-[#ff0033] font-mono text-3xl mb-2">
              ⚠ SYSTEM BREACH
            </h1>
            <h2 className="text-[#ff6666] font-mono text-xl tracking-wider">
              VIRUS.EXE DEPLOYED
            </h2>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-start gap-12 relative z-10">

        {/* PROFILE PANEL */}
        <div className="flex flex-col items-center md:items-start gap-5 md:w-1/3 relative">

          <div className="relative w-52 h-52 md:w-60 md:h-60 -translate-y-[15%]">
            <img
              src={akamePfp}
              className="rounded-full w-full h-full border-4 border-[#ff0033] shadow-[0_0_20px_#ff0033] object-cover"
              alt="pfp"
            />
          </div>

          <h1 className="text-5xl font-bold text-[#ff0033] tracking-widest mt-4">
            <GlitchText>HELLO_WORLD.exe</GlitchText>
          </h1>

          <p className="font-mono text-[#ff0033]/80">
            → Loading Red-Core Environment…
          </p>

          <p className="font-mono text-[#ff0033]/90 animate-pulse">
            → Connection established. Welcome, Operator.
          </p>
        </div>

        {/* AUTH PANEL */}
        {panelActivated && (
          <div className="absolute right-0 top-0 w-80 p-4 bg-[#0c0000]/70 border border-[#ff0033] rounded-md backdrop-blur-md">

            <input
              className="w-full bg-black/40 border border-[#ff0033] text-[#ff0033] px-3 py-2 rounded-sm font-mono"
              placeholder="username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <button
              onClick={handleAuthentication}
              className="w-full mt-3 py-2 bg-[#ff0033]/20 border border-[#ff0033] text-[#ff0033]"
            >
              Authenticate
            </button>
          </div>
        )}

        {/* TERMINAL */}
        {terminalOpen && (
          <div className="kali-terminal">
            <div className="terminal-header border-b border-[#ff0033]">
              <span>Red Linux — root@system</span>
              <button onClick={() => setTerminalOpen(false)}>×</button>
            </div>

            <div ref={terminalRef} className="terminal-body">
              {terminalOutput.map((line, i) => (
                <p key={i} className="text-[#ff0033]">{line}</p>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default About;