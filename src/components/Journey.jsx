import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./atoms/GlitchText";
import { styles } from "../styles";

const journeyNodes = [
  {
    id: 1,
    year: "2024 / May",
    title: "Start of the Quest",
    desc: "Discovered programming through online resources and began learning fundamentals.",
    sources: ["FreeCodeCamp", "YouTube"],
  },
  {
    id: 2,
    year: "2024 / June",
    title: "Consistency Built",
    desc: "Developed discipline, structured learning, and daily coding practice.",
    sources: ["Daily Practice", "Mini Projects"],
  },
  {
    id: 3,
    year: "2024 / July–Aug",
    title: "Creation Phase",
    desc: "Built 300+ projects including websites, 2D games, and 3D experiments while learning modern frameworks.",
    sources: ["React", "Three.js", "Personal Projects"],
  },
  {
    id: 4,
       year: "2025–Present",
    title: "Terminal & Networks",
    desc: "Exploring terminal environments, Linux systems, networking fundamentals, and infrastructure concepts.",
    sources: ["Linux", "Networking", "CLI Tools"],
  },
];

const Journey = () => {
  return (
    <section id="journey" className="relative py-24 text-[#ff0033] overflow-hidden">

      <h2 className={styles.sectionHeadText}>
        <GlitchText>My_Journey_Map()</GlitchText>
      </h2>

      <div className="relative max-w-5xl mx-auto mt-24">

        {/* WAVY ROADMAP */}
        <svg
          className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-40"
          viewBox="0 0 200 1200"
          fill="none"
        >
          <motion.path
            d="
              M100 0
              C 100 180, 40 300, 100 420
              C 160 540, 60 680, 100 820
              C 140 960, 100 1080, 100 1200
            "
            stroke="#ff0033"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="12 12"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
          />
        </svg>

        {/* LEVEL NODES */}
        <div className="relative flex flex-col gap-36">
          {journeyNodes.map((node, index) => (
            <motion.div
              key={node.id}
              className={`relative flex ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
              initial={{ opacity: 0, y: 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* CHECKPOINT NODE */}
              <div className="absolute left-1/2 -translate-x-1/2">
                <motion.div
                  className="relative"
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 220, damping: 16 }}
                >
                  {/* ENERGY RIPPLE */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-[#ff0033]/70"
                    animate={{
                      scale: [1, 1.8],
                      opacity: [0.8, 0],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />

                  {/* CORE */}
                  <motion.div
                    className="w-6 h-6 rounded-full bg-[#ff0033]"
                    animate={{
                      boxShadow: [
                        "0 0 8px #ff0033",
                        "0 0 30px #8b0000",
                        "0 0 8px #ff0033",
                      ],
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* INNER GLOW */}
                  <div className="absolute inset-1 rounded-full bg-[#3a0000]/80 blur-[1px]" />
                </motion.div>
              </div>

              {/* LEVEL CARD */}
              <div className="relative w-[45%] bg-[#0a0000] border border-[#ff003355] rounded-xl p-6 shadow-[0_0_15px_#ff0033] overflow-hidden">

                {/* SCAN EFFECT */}
                <motion.div
                  className="absolute -left-full top-0 w-full h-full bg-gradient-to-r from-transparent via-[#ff0033]/10 to-transparent pointer-events-none"
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <p className="text-xs font-mono opacity-60 text-[#ff0033]">
                  {node.year}
                </p>

                <h3 className="text-xl font-bold uppercase mt-1 text-[#ff0033]">
                  {node.title}
                </h3>

                <p className="mt-2 text-sm font-mono opacity-90 text-[#ff0033]">
                  {node.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {node.sources.map((src, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 bg-[#ff003322] border border-[#ff0033] rounded font-mono uppercase text-[#ff0033]"
                    >
                      {src}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;