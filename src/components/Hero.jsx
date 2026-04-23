import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ComputersCanvas } from "./canvas";
import GlitchText from "./atoms/GlitchText";
import "../styles/hero.css";
import AkamePFP from "../assets/scarlet.jpg";

const Hero = () => {
  
  const [systemStats, setSystemStats] = useState({ cpu: 12, ram: 24, temp: 41, gpu: 18 });
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [deviceLogs, setDeviceLogs] = useState([]);

 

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
      <div className="absolute z-10 w-full flex sm:block items-center justify-center text-end h-screen sm:h-auto sm:top-12 sm:left-1/2 sm:-translate-x-1/2 px-4 sm:px-6 md:px-8">
       <h1 className="glitch-title text-[#ff0033] font-mono 
text-[4.5rem] sm:text-[5.5rem] md:text-[6rem] lg:text-[7rem] xl:text-[8rem]
tracking-tighter translate-x-2 md:translate-y-[10px]">   <GlitchText>SOPØ</GlitchText>
          <br className="sm:hidden" />
          <span className="sm:hidden">
            <GlitchText></GlitchText>
          </span>
          <span className="hidden sm:inline">
            <GlitchText></GlitchText>
          </span>
        </h1>
      </div>

      

      {/* USER PFP PANEL */}
      <div className="pfp-panel absolute md:translate-x-[10%] md:translate-y-[40%]">
        <img
          src={AkamePFP}
          alt="User Avatar"
          className="rounded-full w-full h-auto aspect-square border-2 border-[#ff0033] shadow-glow object-cover"
        />
        <p className="text-[#ff0033] font-mono text-center text-[10px] sm:text-xs mt-1">
          USER: SOPØ
        </p>
        <p className="text-[#ff0033] font-mono text-center text-[9px] sm:text-[10px] opacity-70 flex items-center justify-center gap-1">
          <i className="fa-solid fa-earth-africa text-white text-[10px] sm:text-[12px]"></i>
          Status: Online
        </p>
      </div>

      

     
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