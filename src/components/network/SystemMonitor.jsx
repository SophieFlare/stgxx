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

      return () => clearInterval(typer);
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
          className="fixed top-1/2 right-0 z-50 flex flex-col items-center
          bg-[#ff003322] hover:bg-[#ff003355]
          text-[#ff0033] font-bold px-2 py-4 rounded-l-xl border border-[#ff0033]
          shadow-[0_0_15px_#ff0033] backdrop-blur-sm cursor-pointer"
        >
          <span className="rotate-90 text-[0.7rem] tracking-widest mb-3">
            SYSTEM
          </span>
          <span className="rotate-90 text-[0.7rem] tracking-widest">
            MONITOR
          </span>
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
              className="bg-[#000000] w-full max-w-md p-4 rounded-xl border border-[#ff0033]
              shadow-[0_0_20px_#ff0033] relative text-[#ff0033] font-mono"
            >
              {/* Close */}
              <button
                className="absolute top-2 right-3 text-[#ff0033]"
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
                <p className="text-center text-[#ff0033] animate-pulse">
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
                          <span className={danger ? "text-[#ff0033]" : ""}>
                            {Math.round(value)}
                            {key !== "temp" ? "%" : "°C"}
                          </span>
                        </div>

                        <div className="h-1 bg-[#1a0000] mt-1 rounded">
                          <motion.div
                            animate={{ width: `${value}%` }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className={`h-full ${
                              danger ? "bg-[#ff0033]" : "bg-[#ff0033]"
                            } rounded`}
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* MATRIX */}
                  <div className="mt-3 text-[0.65rem] text-[#ff0033] max-h-24 overflow-hidden">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <p key={i}>{Math.random().toString(2).slice(2, 14)}</p>
                    ))}
                  </div>

                  <button
                    onClick={openScanner}
                    className="mt-3 w-full border border-[#ff0033] text-[#ff0033]
                    text-xs px-2 py-1 rounded hover:bg-[#ff003322] transition"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black backdrop-blur-sm p-2"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-[#000000] w-full max-w-md p-4 rounded-xl border border-[#ff0033]
              shadow-[0_0_20px_#ff0033] text-[#ff0033] font-mono relative overflow-hidden"
            >
              <button
                className="absolute top-2 right-3 text-[#ff0033]"
                onClick={() => setScannerOpen(false)}
              >
                ✕
              </button>

              <p className="text-center tracking-widest text-xs mb-2">
                DEVICE_SCANNER.exe
              </p>

              <div className="max-h-80 overflow-y-auto space-y-1">
                {deviceLogs.map((line, i) => (
                  <p key={i} className="text-xs">
                    <TypingLine text={line} delay={i * 100} />
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}