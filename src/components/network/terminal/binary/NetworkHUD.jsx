import { useEffect, useState } from "react";

const NetworkHUD = () => {
  const [latency, setLatency] = useState(120);
  const [loss, setLoss] = useState(2);
  const [tcp, setTcp] = useState(true);
  const [warning, setWarning] = useState(false);
  const [bars, setBars] = useState([]);

  // ⚡ dynamic stats
  useEffect(() => {
    const interval = setInterval(() => {
      const newLatency = Math.floor(80 + Math.random() * 180);
      const newLoss = Math.floor(Math.random() * 20);

      setLatency(newLatency);
      setLoss(newLoss);
      setTcp(Math.random() > 0.3);
      setWarning(newLoss > 10 || newLatency > 200);

      // generate activity bars
      setBars(
        Array.from({ length: 24 }, () =>
          Math.random() > 0.5 ? 1 : 0
        )
      );
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* 📊 PROTOCOL HUD */}
      <div className="absolute top-20 left-5 font-mono text-red-400 text-xs opacity-95">

        <div className="mb-2 tracking-widest text-[11px] text-red-300 animate-pulse">
          ▣ PROTOCOL FLOW
        </div>

        <div className="space-y-[2px]">

          <div className="flex items-center gap-2">
            <span>⇄</span>
            <span>TCP:</span>
            <span className={tcp ? "text-green-400" : "text-red-700"}>
              {tcp ? "ACTIVE" : "DROPPED"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span>⟲</span>
            <span>UDP:</span>
            <span className={!tcp ? "text-red-400 animate-pulse" : "text-red-700"}>
              {!tcp ? "UNSTABLE" : "IDLE"}
            </span>
          </div>

        </div>

        {/* 📡 activity bars */}
        <div className="mt-3 flex gap-[2px]">
          {bars.map((b, i) => (
            <div
              key={i}
              className="w-[3px] h-[8px] transition-all duration-300"
              style={{
                background: b
                  ? "#ff0033"
                  : "rgba(255,0,0,0.15)",
              }}
            />
          ))}
        </div>

      </div>

      {/* ⚠️ STATUS */}
      <div className="absolute bottom-5 left-5 font-mono text-red-500 text-xs">

        <div className="tracking-widest mb-2 text-[11px] text-red-300">
          ⚠ NETWORK STATUS
        </div>

        <div className={`flex items-center gap-2 ${warning ? "text-red-300 animate-pulse" : ""}`}>
          <span>🌐</span>
          <span>WAN:</span>
          <span>{warning ? "DEGRADED" : "STABLE"}</span>
        </div>

        <div className="flex items-center gap-2">
          <span>📉</span>
          <span>LOSS:</span>
          <span className={loss > 10 ? "text-red-300" : ""}>
            {loss}%
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span>⏱</span>
          <span>LATENCY:</span>
          <span className={latency > 200 ? "text-red-300" : ""}>
            {latency}ms
          </span>
        </div>

        {/* 🚨 warning */}
        {warning && (
          <div className="mt-3 text-[10px] text-red-300 animate-pulse">
            >>> NETWORK INSTABILITY DETECTED
          </div>
        )}

      </div>
    </>
  );
};

export default NetworkHUD;