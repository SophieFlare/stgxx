import React, { useState } from "react";

const CV = () => {
  const [open, setOpen] = useState(null);

  const items = [
    { id: "about", label: "ABOUT", icon: "📁", x: 20, y: 20 },
    { id: "skills", label: "SKILLS", icon: "📁", x: 10, y: 35 },
    { id: "projects", label: "PROJECTS", icon: "📁", x: 30, y: 35 },
    { id: "experience", label: "EXPERIENCE", icon: "📁", x: 15, y: 55 },
    { id: "contact", label: "CONTACT", icon: "📁", x: 25, y: 55 },
  ];

  return (
    <div
      className="w-full h-screen relative overflow-hidden font-mono"
      style={{
        backgroundImage: `url(/assets/kali.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY (NO BLUR) */}
      <div className="absolute inset-0" />

      {/* HEART ICON LAYOUT (LEFT SIDE) */}
      <div className="absolute left-10 top-20 w-[300px] h-[400px] z-10">

        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => setOpen(item.id)}
            className="absolute flex flex-col items-center cursor-pointer group"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
            }}
          >
            <div className="text-4xl group-hover:scale-125 transition">
              {item.icon}
            </div>

            <div className="text-white text-xs mt-1 opacity-70 group-hover:opacity-100">
              {item.label}
            </div>
          </div>
        ))}

      </div>

      {/* WINDOW POPUP */}
      {open && (
        <div className="absolute inset-0 flex items-center justify-center z-20">

          <div className="w-[600px] bg-black border border-[#ff0033] shadow-[0_0_30px_#ff0033] p-6 relative">

            <button
              onClick={() => setOpen(null)}
              className="absolute top-2 right-3 text-[#ff0033]"
            >
              ✕
            </button>

            <h1 className="text-white text-xl mb-4">
              {open.toUpperCase()}
            </h1>

            <p className="text-white/70 text-sm">
              {open === "about" && "Cyber dev profile overview."}
              {open === "skills" && "React, Linux, Cyber UI systems."}
              {open === "projects" && "Network tools, hacker dashboards."}
              {open === "experience" && "Self-built cyber interfaces."}
              {open === "contact" && "Encrypted communication channel."}
            </p>

          </div>
        </div>
      )}
    </div>
  );
};

export default CV;