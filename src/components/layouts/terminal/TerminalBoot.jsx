import React, { useEffect, useState } from "react";

const bootSequence = [
  { type: "BIOS", text: "POST check: CPU OK / RAM OK / NIC OK", delay: 400 },
  { type: "KERNEL", text: "Loading Linux kernel modules...", delay: 500 },
  { type: "DRIVER", text: "Initializing network drivers (eth0, wlan0)", delay: 450 },
  { type: "NET", text: "Assigning DHCP address...", delay: 600 },
  { type: "NET", text: "IP assigned: 192.168.0.3", delay: 400 },
  { type: "NET", text: "MAC: 00:1A:2B:3C:4D:5E", delay: 300 },
  { type: "FIREWALL", text: "Firewall rules loaded (iptables)", delay: 500 },
  { type: "ROUTING", text: "Routing table sync with gateway 192.168.0.1", delay: 500 },
  { type: "SERVICES", text: "Starting SSH / DNS / HTTP services...", delay: 600 },
  { type: "FINAL", text: "SYSTEM READY", delay: 700 }
];

const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?/";

const TerminalBoot = ({ onFinish }) => {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    let i = 0;
    let total = bootSequence.length;

    const run = () => {
      if (i < total) {
        const item = bootSequence[i];

        setTimeout(() => {
          setLines((prev) => [...prev, `[${item.type}] ${item.text}`]);
          setProgress(Math.floor(((i + 1) / total) * 100));
          i++;
          run();
        }, item.delay);
      } else {
        setTimeout(() => {
          setFlash(true);

          setTimeout(() => {
            onFinish();
          }, 800);
        }, 500);
      }
    };

    run();
  }, []);

  // glitch overlay effect
  const glitchText = (text) => {
    if (Math.random() > 0.85) {
      return text
        .split("")
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
    }
    return text;
  };

  return (
    <div className="fixed bottom-4 left-4 w-[90%] sm:w-[40%] z-50 bg-black border border-[#ff0033] p-3 font-mono text-xs sm:text-sm overflow-hidden">

      {/* PROGRESS BAR */}
      <div className="w-full h-1 bg-[#220000] mb-2">
        <div
          className="h-1 bg-[#ff0033] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* FLASH SCREEN */}
      {flash && (
        <div className="absolute inset-0 flex items-center justify-center bg-black text-[#ff0033] text-lg animate-pulse z-50">
          ACCESS GRANTED
        </div>
      )}

      {/* BOOT LOGS */}
      <div className="text-[#ff0033] space-y-1">
        {lines.map((line, i) => (
          <p key={i} className="opacity-90">
            {glitchText(line)}
          </p>
        ))}
      </div>

      {/* STATUS FOOTER */}
      <div className="mt-2 text-xs text-gray-500 flex justify-between">
        <span>BOOTING NETWORK STACK</span>
        <span>{progress}%</span>
      </div>

    </div>
  );
};

export default TerminalBoot;