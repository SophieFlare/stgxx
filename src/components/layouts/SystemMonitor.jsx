import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* Optional glitch wrapper */
const GlitchText = ({ children }) => <span>{children}</span>;

/* Typing effect for scanner lines */
const TypingLine = ({ text, delay = 0 }) => {
  const [display, setDisplay] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setTimeout(() => {
      const typer = setInterval(() => {
        setDisplay((prev) => prev + text[i]);
        i++;
        if (i >= text.length) clearInterval(typer);
      }, 30);
    }, delay);
    return () => clearTimeout(interval);
  }, [text, delay]);
  return <span>{display}</span>;
};

export default function SystemMonitor() {
  const [monitorOpen, setMonitorOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [booting, setBooting] = useState(false);

  const [systemStats, setSystemStats] = useState({
    cpu: 12,
    gpu: 9,
    ram: 28,
    temp: 41,
  });

  const [deviceLogs, setDeviceLogs] = useState([
    "Initializing scanner core...",
    "Awaiting user command...",
  ]);

  // Fake live system fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats((s) => ({
        cpu: Math.min(100, Math.max(5, s.cpu + (Math.random() * 10 - 5))),
        gpu: Math.min(100, Math.max(5, s.gpu + (Math.random() * 10 - 5))),
        ram: Math.min(100, Math.max(10, s.ram + (Math.random() * 6 - 3))),
        temp: Math.min(95, Math.max(35, s.temp + (Math.random() * 4 - 2))),
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const openMonitor = () => {
    setBooting(true);
    setMonitorOpen(true);
    setTimeout(() => setBooting(false), 1400);
  };

  const openScanner = () => {
    setScannerOpen(true);
    setDeviceLogs([
      "DEVICE SCANNER INITIALIZED",
      "Collecting system fingerprints...",
      "Analyzing environment...",
    ]);
  };

  // Live log feed
  useEffect(() => {
    if (!scannerOpen) return;
    const interval = setInterval(() => {
      setDeviceLogs((logs) => [
        ...logs.slice(-12),
        `SCAN_${Math.random().toString(16).slice(2, 10)} :: ${
          Math.random() > 0.9 ? "ALERT" : "OK"
        }`,
      ]);
    }, 700);
    return () => clearInterval(interval);
  }, [scannerOpen]);

  return (
    <>
      {/* FLOATING SYSTEM BUTTON */}
      {!monitorOpen && (
        <div
          onClick={openMonitor}
          className="fixed top-1/2 right-0 z-50 flex flex-col items-center bg-[#915EFF33] hover:bg-[#915EFF55]
          text-[#FF66FF] font-bold px-2 py-4 rounded-l-xl border border-[#bb86fc]
          shadow-[0_0_15px_#915EFF] backdrop-blur-sm cursor-pointer"
        >
          <span className="rotate-90 text-[0.7rem] tracking-widest mb-3">
            SYSTEM
          </span>
          <span className="rotate-90 text-[0.7rem] tracking-widest">
            MONITOR
          </span>
          {[0, 0.2].map((d, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: d }}
              className="mt-2 w-2 h-2 border-t-2 border-r-2 border-[#FF66FF] rotate-45"
            />
          ))}
        </div>
      )}

      {/* SYSTEM MONITOR MODAL */}
      <AnimatePresence>
        {monitorOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0a0010] w-full max-w-md p-4 rounded-xl border border-[#915EFF]
              shadow-[0_0_20px_#915EFF] relative text-[#bb86fc] font-mono"
            >
              {/* Close */}
              <button
                className="absolute top-2 right-3 text-[#FF66FF]"
                onClick={() => {
                  setMonitorOpen(false);
                  setScannerOpen(false);
                }}
              >
                ✕
              </button>

              <p className="text-center tracking-widest text-xs mb-2">
                SYSTEM_MONITOR.exe
              </p>

              {booting ? (
                <p className="text-center text-[#FF66FF] animate-pulse">
                  Booting core modules...
                </p>
              ) : (
                <>
                  {/* STATS */}
                  {Object.entries(systemStats).map(([key, value]) => {
                    const danger = value > 75;
                    return (
                      <div key={key} className="mb-2">
                        <div className="flex justify-between text-xs">
                          <span>{key.toUpperCase()}</span>
                          <span
                            className={`${
                              danger ? "text-pink-400 animate-pulse" : ""
                            }`}
                          >
                            {Math.round(value)}
                            {key !== "temp" ? "%" : "°C"}
                          </span>
                        </div>
                        <div className="h-1 bg-[#1a002a] mt-1 rounded">
                          <motion.div
                            animate={{ width: `${value}%` }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className={`h-full ${
                              danger
                                ? "bg-pink-500 animate-pulse"
                                : "bg-purple-500"
                            } rounded`}
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* MATRIX */}
                  <div className="mt-3 text-[0.65rem] text-purple-400 max-h-24 overflow-hidden animate-flicker">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <p key={i}>{Math.random().toString(2).slice(2, 14)}</p>
                    ))}
                  </div>

                  <button
                    onClick={openScanner}
                    className="mt-3 w-full border border-[#FF66FF] text-[#FF66FF]
                    text-xs px-2 py-1 rounded hover:bg-[#7a33ff22] hover:scale-105 transition-transform duration-150"
                  >
                    Open Device Scanner
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DEVICE SCANNER */}
      <AnimatePresence>
        {scannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-[#0a0010] w-full max-w-md p-4 rounded-xl border border-[#915EFF]
              shadow-[0_0_20px_#915EFF] text-[#bb86fc] font-mono relative overflow-hidden"
            >
              <button
                className="absolute top-2 right-3 text-[#FF66FF]"
                onClick={() => setScannerOpen(false)}
              >
                ✕
              </button>

              <p className="text-center tracking-widest text-xs mb-2">
                DEVICE_SCANNER.exe
              </p>

              <div className="max-h-80 overflow-y-auto space-y-1">
                {deviceLogs.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className={`text-xs ${
                      line.includes("ALERT")
                        ? "text-pink-400 animate-pulse"
                        : "text-purple-300"
                    }`}
                    style={{
                      textShadow: "0 0 2px #bb86fc, 0 0 6px #915EFF",
                    }}
                  >
                    <TypingLine text={line} delay={i * 100} />
                  </motion.p>
                ))}
              </div>

              {/* Tiny spark effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0, 0.2, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 0.4, repeat: Infinity }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-pink-400 rounded-full"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
