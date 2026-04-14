import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ComputersCanvas } from "./canvas";
import GlitchText from "./atoms/GlitchText";
import "../styles/hero.css";
import AkamePFP from "../assets/scarlet.jpg";

const Hero = () => {
  const [logs, setLogs] = useState([]);
  const [systemStats, setSystemStats] = useState({ cpu: 12, ram: 24, temp: 41, gpu: 18 });
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [deviceLogs, setDeviceLogs] = useState([]);

  useEffect(() => {
    const terminalLines = [
      "[*] Initializing cyberdeck...",
      "[✓] Loading shaders...",
      "[*] Hacking mainframe...",
      "[!WARN] Firewall detected",
      "[✓] Proxy connected",
      "[*] Downloading 3D assets...",
      "[✓] Portfolio ready",
    ];
    let index = 0;
    const interval = setInterval(() => {
      if (index < terminalLines.length) setLogs(prev => [...prev, terminalLines[index++]]);
      else clearInterval(interval);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats({
        cpu: Math.floor(Math.random() * 40) + 10,
        ram: Math.floor(Math.random() * 50) + 10,
        temp: Math.floor(Math.random() * 20) + 35,
        gpu: Math.floor(Math.random() * 50) + 5,
      });
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const openScanner = () => {
    setScannerOpen(true);
    const deviceLines = [
      "[*] Scanning device 192.168.0.2...",
      "[✓] Device discovered: SOPHIE-LAPTOP",
      "[*] OS: Kali Linux",
      "[*] Services: SSH, HTTP, VNC",
      "[*] Ports: 22 OPEN, 80 OPEN, 443 OPEN",
      "[*] Checking firewall status...",
      "[✓] Firewall bypassed",
      "[*] Enumerating active users...",
      "[✓] Found users: admin, guest, sophi3",
      "[*] Downloading device info...",
      "[✓] Scan complete. No threats found.",
    ];

    let idx = 0;
    setDeviceLogs([]);
    const interval = setInterval(() => {
      if (idx < deviceLines.length) setDeviceLogs(prev => [...prev, deviceLines[idx++]]);
      else clearInterval(interval);
    }, 300);
  };

  return (
    <section id="home" className="relative w-full h-screen mx-auto overflow-hidden bg-transparent">

      {/* TITLE */}
      <div className="absolute z-10 w-full flex sm:block items-center justify-center text-center h-screen sm:h-auto sm:top-12 sm:left-1/2 sm:-translate-x-1/2 px-4 sm:px-6 md:px-8">
        <h1 className="glitch-title text-[#ff0033] font-mono text-[3.8rem] xs:text-[4.2rem] sm:text-[4.5rem] md:text-[4.5rem] lg:text-[5.5rem] xl:text-[6rem] md:translate-y-[40px]">
          <GlitchText>SC4RLET04</GlitchText>
          <br className="sm:hidden" />
          <span className="sm:hidden">
            <GlitchText></GlitchText>
          </span>
          <span className="hidden sm:inline">
            <GlitchText></GlitchText>
          </span>
        </h1>
      </div>

      {/* TERMINAL LOGS */}
      <div className="absolute bottom-4 left-0 w-[35%] z-10 flex flex-col gap-1">
        {logs.map((line, i) => (
          <p key={i} className="text-[#ff0033] font-mono text-xs sm:text-sm leading-snug" style={{ textShadow: "0 0 2px #ff0033, 0 0 5px #8b0000" }}>
            <GlitchText>{line}</GlitchText>
          </p>
        ))}
      </div>

      {/* USER PFP PANEL */}
      <div className="pfp-panel absolute md:translate-x-[10%] md:translate-y-[40%]">
        <img
          src={AkamePFP}
          alt="User Avatar"
          className="rounded-full w-full h-auto aspect-square border-2 border-[#ff0033] shadow-glow object-cover"
        />
        <p className="text-[#ff0033] font-mono text-center text-[10px] sm:text-xs mt-1">
          USER: Scarlet
        </p>
        <p className="text-[#ff0033] font-mono text-center text-[9px] sm:text-[10px] opacity-70 flex items-center justify-center gap-1">
          <i className="fa-solid fa-earth-africa text-white text-[10px] sm:text-[12px]"></i>
          Status: Online
        </p>
      </div>

      {/* SYSTEM MONITOR BUTTON */}
      {!monitorOpen && (
        <div
          className="fixed top-1/2 right-0 z-50 flex flex-col items-center justify-center bg-[#2a0000]/40 hover:bg-[#3a0000]/60 
                     text-[#ff0033] font-bold px-2 py-4 rounded-l-xl border-l border-t border-b border-[#ff0033] 
                     shadow-[0_0_12px_#ff0033] backdrop-blur-sm cursor-pointer"
          onClick={() => setMonitorOpen(true)}
        >
          <span className="rotate-90 uppercase tracking-wider text-[0.65rem] sm:text-[0.75rem] mb-3">SYSTEM</span>
          <span className="rotate-90 uppercase tracking-wider text-[0.65rem] sm:text-[0.75rem]">MONITOR</span>

          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1, repeat: Infinity }}
            className="mt-2 w-2 h-2 border-t-2 border-r-2 border-[#ff0033] rotate-45"
          />
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            className="mt-1 w-2 h-2 border-t-2 border-r-2 border-[#ff0033] rotate-45"
          />
        </div>
      )}

      {/* SYSTEM MONITOR */}
      {monitorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2">
          <div className="bg-[#0a0000] w-full sm:w-3/4 md:w-1/2 lg:w-1/3 max-w-xl p-4 rounded-xl border border-[#ff0033] shadow-[0_0_15px_#ff0033] relative">

            <button className="absolute top-2 right-3 text-[#ff0033] font-bold text-lg" onClick={() => setMonitorOpen(false)}>
              ✕
            </button>

            <p className="panel-title text-center mb-2 text-[#ff0033]">SYSTEM_MONITOR.exe</p>

            <div className="stat flex justify-between text-[#ff0033]"><span>CPU LOAD</span><span>{systemStats.cpu}%</span></div>
            <div className="stat flex justify-between text-[#ff0033]"><span>GPU LOAD</span><span>{systemStats.gpu}%</span></div>
            <div className="stat flex justify-between text-[#ff0033]"><span>RAM USAGE</span><span>{systemStats.ram}%</span></div>
            <div className="stat flex justify-between text-[#ff0033]"><span>SYSTEM TEMP</span><span>{systemStats.temp}°C</span></div>

            <div className="matrix-box max-h-64 overflow-hidden mt-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <p key={i} className="matrix-line text-[#ff0033]">
                  {Math.random().toString(2).slice(2, 14)}
                </p>
              ))}
            </div>

            <button
              className="mt-2 w-full text-xs sm:text-sm text-[#ff0033] font-mono border border-[#ff0033] px-2 py-1 rounded hover:bg-[#2a0000]"
              onClick={openScanner}
            >
              Open Device Scanner
            </button>
          </div>
        </div>
      )}

      {/* DEVICE SCANNER */}
      {scannerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2">
          <div className="bg-[#0a0000] w-full max-w-md p-4 rounded-xl border border-[#ff0033] shadow-[0_0_15px_#ff0033] relative">

            <button className="absolute top-2 right-3 text-[#ff0033] font-bold text-lg" onClick={() => setScannerOpen(false)}>
              ✕
            </button>

            <p className="panel-title text-center mb-2 text-[#ff0033]">DEVICE_SCANNER.exe</p>

            <div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
              {deviceLogs.map((line, i) => (
                <p key={i} className="text-[#ff0033] font-mono text-xs leading-snug">
                  <GlitchText>{line}</GlitchText>
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3D CANVAS */}
      <div className="absolute top-0 left-0 w-full z-0 h-[40vh] sm:h-[60vh] md:h-screen">
        <ComputersCanvas className="w-full h-full" />
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-16 sm:bottom-10 w-full flex justify-center items-center z-20">
        <a href="#about" className="relative">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rotate-45 border-4 border-[#ff0033] flex justify-center items-center">
            <div className="rotate-[-45deg] flex justify-center items-start">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-2 h-2 border-l-2 border-b-2 border-[#ff0033] rotate-[45deg]"
              />
            </div>
          </div>
        </a>
      </div>

    </section>
  );
};

export default Hero;