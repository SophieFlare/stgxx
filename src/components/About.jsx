import { useEffect, useState } from "react";
import "../styles/introduction.css";
import { initAllGlitch, update } from "../utils/helloWorld";
import akamePfp from "../assets/scarlet.jpg";
import GlitchText from "./atoms/GlitchText";

import Virus from "./ui/device/Virus";
import Scanner from "./ui/device/Scanner";

const About = () => {
  const [logs, setLogs] = useState([]);
  const [username, setUsername] = useState("");
  const [virusTriggered, setVirusTriggered] = useState(false);
  const [panelActivated, setPanelActivated] = useState(true);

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

  /* ---------------- AUTH ---------------- */
  const handleAuthentication = () => {
    if (!username) return;
    setVirusTriggered(true);
  };

  /* ---------------- FLOATING NODES ---------------- */
  const nodes = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 6 + 2,
  }));

  return (
    <section className="hello-world relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {/* FLOATING NODES */}
      {nodes.map((n) => (
        <div
          key={n.id}
          className="absolute rounded-full bg-[#ff0033] opacity-50 hover:opacity-100 shadow-[0_0_10px_#ff0033]"
          style={{
            top: `${n.top}%`,
            left: `${n.left}%`,
            width: `${n.size}px`,
            height: `${n.size}px`,
          }}
        />
      ))}

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-start gap-12 relative z-10">

        {/* LEFT PROFILE */}
        <div className="flex flex-col items-center md:items-start gap-5 md:w-1/3">
          <div className="w-52 h-52">
            <img
              src={akamePfp}
              className="rounded-full w-full h-full border-4 border-[#ff0033] shadow-[0_0_20px_#ff0033]"
              alt="pfp"
            />
          </div>

          <h1 className="text-5xl font-bold text-[#ff0033]">
            <GlitchText>HELLO_WORLD.exe</GlitchText>
          </h1>

          <p className="font-mono text-[#ff0033]/80">
            → Red-Core Loaded
          </p>
        </div>

        {/* 🔥 RIGHT SIDE STACK */}
        <div className="absolute right-10 top-20 flex flex-col items-center gap-6 w-[420px]">

          {/* AUTH PANEL */}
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

          {/* VIRUS (only after auth) */}
          {virusTriggered && (
            <Virus username={username} trigger={virusTriggered} />
          )}

          {/* SCANNER */}
          <Scanner />

        </div>
      </div>
    </section>
  );
};

export default About;