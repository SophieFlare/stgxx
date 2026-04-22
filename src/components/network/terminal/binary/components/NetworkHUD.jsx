import { useEffect, useState } from "react";

const NetworkHUD = () => {
  const [latency, setLatency] = useState(120);
  const [loss, setLoss] = useState(2);
  const [tcp, setTcp] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(80 + Math.random() * 180));
      setLoss(Math.floor(Math.random() * 20));
      setTcp(Math.random() > 0.3);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* 🔻 BOTTOM LEFT: NETWORK STATUS */}
      <div className="absolute bottom-5 left-5 font-mono text-[11px] text-red-400 opacity-80 space-y-1">

        <div className="text-red-300 tracking-widest mb-1">
          NETWORK
        </div>

        <div>LATENCY: {latency}ms</div>
        <div>LOSS: {loss}%</div>

        {(latency > 200 || loss > 10) && (
          <div className="text-red-500">
            DEGRADED
          </div>
        )}
      </div>

      {/* 🔻 BOTTOM RIGHT: PROTOCOL STATE */}
      <div className="absolute bottom-5 right-5 font-mono text-[11px] text-red-400 opacity-80 space-y-1 text-right">

        <div className="text-red-300 tracking-widest mb-1">
          PROTOCOL
        </div>

        <div>
          TCP:{" "}
          <span className={tcp ? "text-green-400" : "text-red-500"}>
            {tcp ? "ACTIVE" : "DOWN"}
          </span>
        </div>

        <div>
          UDP:{" "}
          <span className={!tcp ? "text-red-400" : "opacity-40"}>
            {!tcp ? "UNSTABLE" : "IDLE"}
          </span>
        </div>

      </div>
    </>
  );
};

export default NetworkHUD;