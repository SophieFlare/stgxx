import React from "react";
import { motion } from "framer-motion";
import GlitchText from "../atoms/GlitchText";

import jobit from "../../assets/jobit.png";
import carrent from "../../assets/carrent.png";
import tripguide from "../../assets/tripguide.png";
import Navbar from "../layouts/Navbar"
/* ================= PROJECT DATA ================= */

const projects = [
  {
    name: "OPTIMUS",
    description:
      "A modern dental studio website built with strong 3D interaction, smooth transitions, and a premium UX. Designed and developed end-to-end with animated visuals and a high-end digital identity for the clinic.",
    tags: [
      { name: "Next.js", color: "text-red-400" },
      { name: "Three.js", color: "text-red-400" },
      { name: "Tailwind", color: "text-red-400" },
    ],
    image: jobit,
    link: "https://optimus-dental-frontend-website.vercel.app/",
  },
  {
    name: "MOCVI",
    description:
      "A wellness-focused brand concept built from scratch. I created the full digital identity for a minimal, health-driven café experience with clean UX and modern aesthetic direction.",
    tags: [
      { name: "Next.js", color: "text-red-400" },
      { name: "Three.js", color: "text-red-400" },
      { name: "Tailwind", color: "text-red-400" },
    ],
    image: carrent,
    link: "https://mocvi.co",
  },
  {
    name: "NERFSPIN",
    description:
      "A table tennis club platform I founded and developed. It serves students and players with class info, scheduling, and a dynamic community-focused interface.",
    tags: [
      { name: "Next.js", color: "text-red-400" },
      { name: "Supabase", color: "text-red-400" },
      { name: "CSS", color: "text-red-400" },
    ],
    image: tripguide,
    link: "https://www.nerfspin.com/",
  },
];

/* ================= COMPONENT ================= */

export default function Projectss() {
  return (
    <><Navbar/>
    <div id="projectss" className="w-full min-h-screen bg-black text-[#ff0033] font-mono relative overflow-hidden">

      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#ff0033_1px,transparent_1px)] bg-[size:35px_35px]" />
      </div>

      {/* HEADER */}
      <div className="relative z-10 pt-24 text-center px-6">

        <h1 className="text-4xl sm:text-6xl font-black tracking-widest">
          <GlitchText>PROJECTS</GlitchText>
        </h1>

        <p className="mt-4 text-xs sm:text-sm text-red-400 opacity-70">
          REAL SYSTEM BUILDS | WEB · 3D · FULLSTACK · DESIGN ENGINEERING
        </p>
      </div>

      {/* PROJECT GRID */}
      <div className="relative z-10 mt-16 px-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group relative border border-red-500/20 bg-black/40 rounded-md overflow-hidden
                       hover:border-red-500/60 transition-all duration-300
                       shadow-[0_0_20px_rgba(255,0,0,0.1)] hover:shadow-[0_0_40px_rgba(255,0,0,0.25)]"
          >

            {/* IMAGE */}
            <div className="h-[180px] overflow-hidden relative">
              <img
                src={p.image}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* glow overlay */}
              <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all" />
            </div>

            {/* CONTENT */}
            <div className="p-4">

              <h2 className="text-lg font-bold tracking-widest">
                {p.name}
              </h2>

              <p className="text-[11px] mt-2 opacity-70 leading-relaxed">
                {p.description}
              </p>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <span
                    key={t.name}
                    className={`text-[10px] border border-red-500/30 px-2 py-1 rounded ${t.color}`}
                  >
                    {t.name}
                  </span>
                ))}
              </div>

              {/* LINK */}
           <button
  onClick={() => window.open(p.link, "_blank")}
  className="mt-4 w-full flex items-center justify-center py-2
             border border-red-500/40
             text-red-400 text-xs tracking-widest
             bg-black/30
             transition-all duration-300
             hover:bg-red-500 hover:text-black
             hover:shadow-[0_0_20px_rgba(255,0,0,0.6)]
             active:scale-95"
>
  OPEN PROJECT →
</button>
            </div>
          </motion.div>
        ))}

      </div>

      {/* FOOTER NOTE */}
      <div className="relative z-10 mt-20 text-center text-[10px] opacity-50 pb-10">
        ENGINE: REACT · THREE.JS · FULLSTACK ARCHITECTURE · UI SYSTEM DESIGN
      </div>

    </div>
    </>
  );
}