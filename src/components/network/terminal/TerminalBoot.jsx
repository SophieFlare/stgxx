import React, { useEffect, useRef, useState } from "react";

const bootSequence = [
  { type: "BIOS", text: "POST check: CPU OK / RAM OK / NIC OK", speed: 6 },
  { type: "KERNEL", text: "Loading kernel modules...", speed: 7 },

  { type: "???", text: "injecting payload into memory...", speed: 5 },
  { type: "WARN", text: "unauthorized access attempt detected", speed: 6 },

  { type: "NET", text: "establishing connection...", speed: 6 },
  { type: "ERR", text: "packet loss... rerouting...", speed: 5 },

  { type: "INTRUSION", text: "external entity connected", speed: 6 },
  { type: "INTRUSION", text: "privilege escalation success", speed: 5 },

  { type: "SYS", text: "overriding system security...", speed: 5 },

  { type: "???", text: "010101010101010101010101010101", speed: 3 },

  { type: "FINAL", text: "SYSTEM BREACH DETECTED", speed: 8 }
];

const TerminalBoot = ({ onFinish }) => {
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [progress, setProgress] = useState(0);
  const [flash, setFlash] = useState(false);
  const [locked, setLocked] = useState(false);

  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    let i = 0;

const typeLine = (text, speed, callback) => {
  let index = 0;

  const interval = setInterval(() => {
    if (locked) return;

    // base visible text
    let base = text.slice(0, index);

    // 🔥 CHAOS LAYER (binary + glitch injection)
    const chaosChance = Math.random();

    if (chaosChance > 0.6) {
      const chaos =
        Math.random() > 0.5
          ? " 01010101 ".repeat(Math.floor(Math.random() * 2 + 1))
          : " █▓▒░ ".repeat(Math.floor(Math.random() * 2 + 1));

      base = base + chaos;
    }

    if (chaosChance > 0.85) {
      base =
        base +
        " " +
        Math.random().toString(2).slice(2, 10) +
        Math.random().toString(2).slice(2, 6);
    }

    setCurrentLine(base);

    index++;

    if (index > text.length) {
      clearInterval(interval);

      // final clean commit (removes chaos)
      setCurrentLine(text);

      setLines((prev) => [...prev, text]);
      setCurrentLine("");
      callback();
    }
  }, speed);
};

    const run = () => {
      if (i < bootSequence.length) {
        const item = bootSequence[i];

        typeLine(`[${item.type}] ${item.text}`, item.speed, () => {
          setProgress(Math.floor(((i + 1) / bootSequence.length) * 100));
          i++;
          run();
        });
      } else {
        // ⚡ INSTANT FINAL TAKEOVER (NO DELAY DRAMA)
        setLocked(true);

        setLines((prev) => [
          ...prev,
          "",
          "⚠ SYSTEM CONTROL OVERRIDE DETECTED",
          "⚠ INPUT INTERFACE DISABLED",
          "⚠ EXTERNAL ENTITY HAS FULL ACCESS"
        ]);

        setProgress(100);

        setFlash(true); // immediately show final screen

        // small pause before exiting (still fast)
        setTimeout(() => {
          onFinish();
        }, 1800);
      }
    };

    run();
  }, [onFinish, locked]);
useEffect(() => {
  const chaosTimer = setTimeout(() => {
    if (window.__triggerBinaryChaos) {
      window.__triggerBinaryChaos();
    }
  }, 2500); // 🔥 appears BEFORE boot ends

  return () => clearTimeout(chaosTimer);
}, []);
  return (
    <div className="fixed bottom-4 left-4 w-[90%] sm:w-[40%] z-50 bg-black border border-red-600 p-3 font-mono text-xs sm:text-sm overflow-hidden">

      {/* PROGRESS */}
      <div className="w-full h-1 bg-[#220000] mb-2">
        <div
          className="h-1 bg-red-600 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      {flash && (
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-[#ff0033] text-lg z-50">
    <div className="text-xl">⚠ SYSTEM COMPROMISED ⚠</div>
    <div className="text-sm mt-2">INPUT DEVICE LOCKED</div>
    <div className="text-xs mt-2 opacity-70">
      connection maintained by external entity
    </div>
  </div>
)}

      {/* LOGS */}
      <div className="text-[#ff0033] space-y-1">
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}

        {!locked && currentLine && <p>{currentLine}_</p>}
      </div>

      {/* FOOTER */}
      <div className="mt-2 text-xs text-gray-500 flex justify-between">
        <span>{locked ? "INPUT DISABLED" : "SECURITY SCAN ACTIVE"}</span>
        <span>{progress}%</span>
      </div>
    </div>
  );
};

export default TerminalBoot;