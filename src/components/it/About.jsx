import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-black text-green-400 p-10 font-mono">

      {/* Header */}
      <h1 className="text-4xl text-red-500 font-bold tracking-widest">
        SYSTEM PROFILE / ABOUT
      </h1>

      <p className="mt-4 text-gray-400">
        Identity: IT Support Specialist / Network Enthusiast
      </p>

      {/* Divider */}
      <div className="my-6 border-b border-red-500"></div>

      {/* Knowledge Blocks */}
      <div className="space-y-6">

        {/* OSI MODEL */}
        <div>
          <h2 className="text-red-500 text-xl">OSI MODEL</h2>
          <p>Understanding of 7-layer architecture:</p>
          <ul className="list-disc ml-6 text-gray-300">
            <li>Physical → cables, signals</li>
            <li>Data Link → MAC addresses</li>
            <li>Network → IP routing</li>
            <li>Transport → TCP / UDP</li>
            <li>Session → connections</li>
            <li>Presentation → encoding</li>
            <li>Application → HTTP, DNS</li>
          </ul>
        </div>

        {/* NETWORKING */}
        <div>
          <h2 className="text-red-500 text-xl">NETWORKING CORE</h2>
          <ul className="list-disc ml-6 text-gray-300">
            <li>IP addressing (IPv4 basics)</li>
            <li>Subnet understanding</li>
            <li>LAN / WAN structure</li>
            <li>Router roles & NAT</li>
          </ul>
        </div>

        {/* PROTOCOLS */}
        <div>
          <h2 className="text-red-500 text-xl">PROTOCOLS</h2>
          <ul className="list-disc ml-6 text-gray-300">
            <li>TCP → reliable communication</li>
            <li>UDP → fast, no guarantee delivery</li>
            <li>DNS → domain resolution</li>
            <li>DHCP → automatic IP assignment</li>
        </ul>
        </div>

        {/* LINUX */}
        <div>
          <h2 className="text-red-500 text-xl">LINUX BASICS</h2>
          <ul className="list-disc ml-6 text-gray-300">
            <li>Terminal navigation</li>
            <li>File permissions</li>
            <li>Basic networking commands (ping, ifconfig)</li>
          </ul>
        </div>

      </div>

      {/* Footer style statement */}
      <div className="mt-10 text-red-600 italic">
        “I don’t just use systems — I understand how they communicate.”
      </div>

    </div>
  );
}