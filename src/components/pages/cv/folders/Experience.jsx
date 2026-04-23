import React, { useState } from "react";

const Experience = () => {
  const [activeFolder, setActiveFolder] = useState(null);
  const [openFile, setOpenFile] = useState(null);

  const structure = {
    "Cyber Lab Internship": [
      {
        name: "overview.txt",
        content:
          "Worked on cyber UI systems, terminal simulations, and frontend hacking dashboards.",
      },
      {
        name: "tasks.log",
        content:
          "Built animated terminal UI, OS-style navigation system, and real-time glitch effects.",
      },
    ],

    "Frontend Projects": [
      {
        name: "portfolio.md",
        content:
          "Developed interactive portfolio with OS-inspired interface and cyber aesthetic design.",
      },
      {
        name: "cv-system.txt",
        content:
          "Built full desktop-like CV system with file explorer and window management.",
      },
    ],

    "UI Experiments": [
      {
        name: "glitch-ui.txt",
        content:
          "Experimented with glitch effects, scanlines, and cyberpunk UI transitions.",
      },
    ],

    "Freelance Work": [
      {
        name: "clients.log",
        content:
          "Worked with small startups on landing pages and React-based dashboards.",
      },
    ],
  };

  return (
    <div className="w-full h-full font-mono text-[#ff0033] relative">

      {/* ================= FILE EXPLORER ================= */}
      {!activeFolder && (
        <div className="grid grid-cols-2 gap-6 p-6">

          {Object.keys(structure).map((folder, i) => (
            <div
              key={i}
              onClick={() => setActiveFolder(folder)}
              className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
            >
              <div className="text-5xl">📁</div>
              <div className="text-xs mt-2 text-white/80">
                {folder}
              </div>
            </div>
          ))}

        </div>
      )}

      {/* ================= INSIDE FOLDER ================= */}
      {activeFolder && !openFile && (
        <div className="p-4">

          {/* BACK BUTTON */}
          <button
            onClick={() => setActiveFolder(null)}
            className="text-[#ff0033] mb-4"
          >
            ← BACK
          </button>

          <h2 className="text-white mb-4">{activeFolder}</h2>

          <div className="grid grid-cols-2 gap-4">

            {structure[activeFolder].map((file, i) => (
              <div
                key={i}
                onClick={() => setOpenFile(file)}
                className="flex flex-col items-center cursor-pointer hover:scale-110 transition"
              >
                <div className="text-3xl">📄</div>
                <div className="text-xs mt-1 text-white/70">
                  {file.name}
                </div>
              </div>
            ))}

          </div>
        </div>
      )}

      {/* ================= FILE VIEW ================= */}
      {openFile && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">

          <div className="w-[600px] bg-black border border-[#ff0033] shadow-[0_0_30px_#ff0033] p-5 relative">

            {/* CLOSE */}
            <button
              onClick={() => setOpenFile(null)}
              className="absolute top-2 right-3 text-[#ff0033]"
            >
              ✕
            </button>

            {/* TITLE */}
            <h1 className="text-white mb-3">
              {openFile.name}
            </h1>

            {/* CONTENT */}
            <pre className="text-[#ff0033]/80 text-sm whitespace-pre-wrap">
              {openFile.content}
            </pre>

          </div>
        </div>
      )}

    </div>
  );
};

export default Experience;