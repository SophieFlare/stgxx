import React from "react";
import About from "./About";
const nodes = [
  { img: "/assets/world.png", label: "CLIENT_DEVICE", info: "User Layer | OS Active" },
  { img: "/assets/worldd.gif", label: "ROUTER_GATEWAY", info: "Network Layer | Packet Routing" },
  { img: "/assets/silknet_logo.png", label: "ISP_NODE", info: "ISP Connection | WAN Active" },
  { img: "/assets/router.png", label: "INTERNET_CORE", info: "Backbone Network | Global Routing" },
  { img: "/assets/cat.gif", label: "CLIENT_DEVICE", info: "User Layer | OS Active" },
  { img: "/assets/silknet_logo.png", label: "ISP_NODE", info: "ISP Connection | WAN Active" },
  { img: "/assets/earth.mp4", label: "INTERNET_CORE", info: "Backbone Network | Global Routing" },
  { img: "/assets/cat.gif", label: "CLIENT_DEVICE", info: "User Layer | OS Active" },
];

export default function NetworkMap() {
  return (
    <div className="relative w-full h-[300vh]  text-red-500 overflow-hidden">

      {/* LEFT SYSTEM MAP */}
      <div className="absolute left-0 top-0 w-[60%] pl-16">

        <div className="flex flex-col gap-24 relative">

          {nodes.map((n, i) => (
            <Node key={i} {...n} />
          ))}

        </div>

      </div>

      {/* CENTER LINE (NOW PERFECTLY ALIGNED) */}
      <div className="absolute left-[11%] top-0 h-full w-[2px]">
        <div className="relative h-full">

          {/* BACKBONE */}
          <div className="absolute left-0 top-0 w-[2px] h-full bg-red-500/20" />

       {/* CENTER LINE (MORE GLOW DOTS) */}
<div className="absolute left-[20%] top-0 h-full w-[2px]">
  <div className="relative h-full">

    {/* BACKBONE */}
    <div className="absolute left-0 top-0 w-[2px] h-full bg-red-500/20" />

    {/* GLOW DOTS */}
    <div className="absolute top-[60px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_12px_red]" />
    <div className="absolute top-[120px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[180px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_14px_red]" />

    <div className="absolute top-[260px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[320px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_16px_red]" />

    <div className="absolute top-[400px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[460px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_14px_red]" />

    <div className="absolute top-[540px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[600px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_16px_red]" />

    <div className="absolute top-[680px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[740px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_14px_red]" />

    <div className="absolute top-[820px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[880px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_16px_red]" />

    <div className="absolute top-[960px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[1020px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_14px_red]" />

    <div className="absolute top-[1100px] left-[-3px] w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_10px_red]" />
    <div className="absolute top-[1180px] left-[-3px] w-2 h-2 bg-red-500 rounded-full shadow-[0_0_16px_red]" />

  </div>
</div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="absolute right-10 top-20 w-[30%] font-mono text-xs space-y-4">
        <Terminal />
        <SystemStatus />
        <About />
      </div>

    </div>
  );
}

/* NODE */
function Node({ img, label, info }) {
  return (
    <div className="flex items-center gap-6 h-[240px]">

      <img
        src={img}
        className="h-[160px] w-[200px] object-cover rounded-md border border-red-500/20"
      />

      <div className="node-text">
        {label}
        <div className="text-[10px] opacity-70">{info}</div>
      </div>

    </div>
  );
}

/* TERMINAL */
function Terminal() {
  return (
    <div className="p-4 border border-red-500/30 bg-red-500/5 font-mono text-red-400">
      <div className="mb-2">SYSTEM_TERMINAL</div>
      <pre className="text-[11px]">
{`> ipconfig
IPv4: 192.168.1.24

> ping google.com
STATUS: SUCCESS

> tracert isp
HOPS: 12 NODES

> dns lookup
8.8.8.8 ACTIVE`}
      </pre>
    </div>
  );
}

/* STATUS */
function SystemStatus() {
  return (
    <div className="border border-red-500/30 p-3 bg-red-500/5 text-red-400">
      <div>NETWORK STATUS</div>
      <div>✓ DHCP ACTIVE</div>
      <div>✓ DNS RESOLVING</div>
      <div>✓ ROUTING STABLE</div>
      <div>✓ LATENCY: LOW</div>
    </div>
  );
}

/* STYLE */
const style = `
.node-text {
  font-family: monospace;
  font-size: 12px;
  letter-spacing: 2px;
  color: rgba(255, 0, 0, 0.85);
  text-transform: uppercase;
  text-shadow: 0 0 8px rgba(255,0,0,0.5);
  padding: 6px 10px;
  border-left: 2px solid rgba(255,0,0,0.4);
  background: rgba(255,0,0,0.03);
  white-space: nowrap;
}

.node-text::before {
  content: ">> ";
  color: rgba(255, 0, 0, 0.6);
}
`;

if (typeof document !== "undefined") {
  const styleTag = document.createElement("style");
  styleTag.innerHTML = style;
  document.head.appendChild(styleTag);
}