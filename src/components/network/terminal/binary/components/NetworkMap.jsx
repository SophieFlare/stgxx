import React, { useEffect, useState } from "react";
import NetworkHUD from "./NetworkHUD";

import { FaServer, FaWifi, FaNetworkWired } from "react-icons/fa";
import { MdLan } from "react-icons/md";

const nodes = [
  { id: "CORE", type: "core", x: 50, y: 15 },

  { id: "ROUTER-1", type: "router", x: 30, y: 40 },
  { id: "ROUTER-2", type: "router", x: 70, y: 40 },

  { id: "LAN-A", type: "lan", x: 20, y: 70 },
  { id: "LAN-B", type: "lan", x: 40, y: 70 },
  { id: "LAN-C", type: "lan", x: 60, y: 70 },
  { id: "LAN-D", type: "lan", x: 80, y: 70 },

  { id: "WIFI-1", type: "wifi", x: 10, y: 90 },
  { id: "WIFI-2", type: "wifi", x: 90, y: 90 },
];

const connections = [
  ["CORE", "ROUTER-1"],
  ["CORE", "ROUTER-2"],
  ["ROUTER-1", "LAN-A"],
  ["ROUTER-1", "LAN-B"],
  ["ROUTER-2", "LAN-C"],
  ["ROUTER-2", "LAN-D"],
  ["LAN-A", "WIFI-1"],
  ["LAN-D", "WIFI-2"],
];

const iconMap = {
  core: FaServer,
  router: FaNetworkWired,
  lan: MdLan,
  wifi: FaWifi,
};

const NetworkMap = () => {
  const [activeNode, setActiveNode] = useState(null);
  const [packets, setPackets] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const rand = nodes[Math.floor(Math.random() * nodes.length)];
      setActiveNode(rand.id);
    }, 700);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const [from, to] =
        connections[Math.floor(Math.random() * connections.length)];

      setPackets((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          from,
          to,
          type: Math.random() > 0.5 ? "TCP" : "UDP",
          progress: 0,
        },
      ]);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPackets((prev) =>
        prev
          .map((p) => ({ ...p, progress: p.progress + 0.04 }))
          .filter((p) => p.progress < 1)
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const getNode = (id) => nodes.find((n) => n.id === id);

  return (
    <div className="fixed inset-0 font-mono overflow-hidden">

      {/* background grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff003355_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* CONNECTIONS */}
      <svg className="w-full h-full absolute">
        {connections.map(([a, b], i) => {
          const n1 = getNode(a);
          const n2 = getNode(b);

          return (
            <line
              key={i}
              x1={`${n1.x}%`}
              y1={`${n1.y}%`}
              x2={`${n2.x}%`}
              y2={`${n2.y}%`}
              stroke="#ff0033"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="drop-shadow(0 0 6px #ff0033)"
            />
          );
        })}

        {/* PACKETS */}
        {packets.map((p) => {
          const n1 = getNode(p.from);
          const n2 = getNode(p.to);

          const x = n1.x + (n2.x - n1.x) * p.progress;
          const y = n1.y + (n2.y - n1.y) * p.progress;

          return (
            <circle
              key={p.id}
              cx={`${x}%`}
              cy={`${y}%`}
              r="3"
              fill={p.type === "TCP" ? "#00ffcc" : "#ff0033"}
            />
          );
        })}
      </svg>

      {/* NODES */}
      {nodes.map((node) => {
        const Icon = iconMap[node.type];

        return (
          <div
            key={node.id}
            className="absolute flex items-center justify-center"
            style={{
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className={`
                w-16 h-16 rounded-full
                bg-black border border-[#ff0033]
                flex flex-col items-center justify-center
                text-[#ff0033]
                shadow-[0_0_10px_rgba(255,0,51,0.6)]
                transition-all duration-150
                ${
                  activeNode === node.id
                    ? "scale-110 border-red-200 text-red-200 shadow-[0_0_18px_#ff0033]"
                    : ""
                }
              `}
            >
              <Icon size={18} />
              <span className="text-[8px] mt-[2px] text-center">
                {node.id}
              </span>
            </div>
          </div>
        );
      })}

      {/* HUD overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <NetworkHUD />
      </div>
    </div>
  );
};

export default NetworkMap;