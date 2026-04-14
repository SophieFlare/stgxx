import React from "react";

export default function NetworkMap() {
  return (
<div
  className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black bg-no-repeat bg-center"
  style={{
    backgroundImage: "url('/assets/world.gif')",
    backgroundSize: "40%",
  }}
>
      {/* NODES */}

      <div className="absolute top-10 text-center">
        <div className="text-4xl">🌍</div>
        <p className="text-red-500">INTERNET</p>
      </div>

      <div className="absolute top-40 text-center">
        <div className="text-3xl">🌐</div>
        <p className="text-gray-300">ISP</p>
      </div>

      <div className="absolute top-72 text-center">
        <div className="text-3xl">📡</div>
        <p className="text-gray-300">ROUTER</p>
      </div>

      <div className="absolute bottom-60 left-1/3 text-center">
        <div className="text-3xl">💻</div>
        <p className="text-gray-300">PC</p>
      </div>

      <div className="absolute bottom-60 right-1/3 text-center">
        <div className="text-3xl">📱</div>
        <p className="text-gray-300">DEVICE</p>
      </div>

      {/* CONNECTION LINES */}
      <svg className="absolute w-full h-full">

        <line x1="50%" y1="15%" x2="50%" y2="30%" stroke="red" strokeWidth="2" />
        <line x1="50%" y1="30%" x2="50%" y2="50%" stroke="red" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="30%" y2="75%" stroke="red" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="70%" y2="75%" stroke="red" strokeWidth="2" />

        {/* 🔥 PACKET ANIMATION 1 (World → ISP) */}
        <circle r="4" fill="lime">
          <animateMotion dur="2s" repeatCount="indefinite">
            <path d="M 50 15 L 50 30" />
          </animateMotion>
        </circle>

        {/* ISP → Router */}
        <circle r="4" fill="lime">
          <animateMotion dur="2s" repeatCount="indefinite">
            <path d="M 50 30 L 50 50" />
          </animateMotion>
        </circle>

        {/* Router → PC */}
        <circle r="4" fill="lime">
          <animateMotion dur="2.5s" repeatCount="indefinite">
            <path d="M 50 50 L 30 75" />
          </animateMotion>
        </circle>

        {/* Router → Phone */}
        <circle r="4" fill="lime">
          <animateMotion dur="2.5s" repeatCount="indefinite">
            <path d="M 50 50 L 70 75" />
          </animateMotion>
        </circle>

      </svg>

    </div>
  );
}