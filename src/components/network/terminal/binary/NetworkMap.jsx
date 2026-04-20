import React, { useEffect, useState } from "react";
import NetworkHUD from "./NetworkHUD";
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

const NetworkMap = () => {
  const [activeNode, setActiveNode] = useState(null);
  const [packets, setPackets] = useState([]);

  // 🔥 random node activity
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = nodes[Math.floor(Math.random() * nodes.length)];
      setActiveNode(rand.id);
    }, 700);

    return () => clearInterval(interval);
  }, []);

  // ⚡ packet simulation (TCP / UDP)
  useEffect(() => {
    const interval = setInterval(() => {
      const [from, to] =
        connections[Math.floor(Math.random() * connections.length)];

      setPackets((prev) => [
        ...prev,
        {
          id: Date.now(),
          from,
          to,
          type: Math.random() > 0.5 ? "TCP" : "UDP",
          progress: 0,
        },
      ]);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  // 🚀 animate packets
  useEffect(() => {
    const interval = setInterval(() => {
      setPackets((prev) =>
        prev
          .map((p) => ({ ...p, progress: p.progress + 0.05 }))
          .filter((p) => p.progress < 1)
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const getNode = (id) => nodes.find((n) => n.id === id);

  return (
    <div className="absolute inset-0 pointer-events-none font-mono">

      {/* 🌐 CONNECTION LINES */}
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
              stroke="rgba(255,0,0,0.2)"
            />
          );
        })}

        {/* ⚡ PACKETS */}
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
              r="2"
              fill={p.type === "TCP" ? "#00ffcc" : "#ff0033"}
            />
          );
        })}
      </svg>

      {/* 🧠 NODES */}
      {nodes.map((node) => {
        let label = node.id;

        if (node.type === "router") label = "🔀 " + label;
        if (node.type === "wifi") label = "📡 " + label;
        if (node.type === "lan") label = "🖧 " + label;

        return (
          <div
            key={node.id}
            className={`
              absolute text-[10px]
              ${activeNode === node.id ? "text-red-300 scale-110" : "text-red-700"}
            `}
            style={{
              top: `${node.y}%`,
              left: `${node.x}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            ● {label}
          </div>
        );
      })}
<div><NetworkHUD/></div>

    </div>
  );
};

export default NetworkMap;