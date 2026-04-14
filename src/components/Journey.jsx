import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import GlitchText from "./atoms/GlitchText";

const journeyNodes = [
  {
    year: "2024 / May",
    title: "Start of the Quest",
    desc: "Discovered the vast world of coding using Internet resources.",
    sources: ["FreeCodeCamp", "Khan Academy", "SoloLearn", "YouTube", "WWW"],
  },
  {
    year: "2024 / June",
    title: "First Habits Formed",
    desc: "Consistency, discipline, and organization became my power-ups.",
    sources: ["Daily Practice", "Mini Projects"],
  },
  {
    year: "2024 / July",
    title: "Level Up!",
    desc: "Built first small projects and got familiar with HTML, CSS, JS.",
    sources: ["Personal Projects", "Online Tutorials"],
  },
  {
    year: "2024 / Aug",
    title: "Exploring the Unknown",
    desc: "Dived deeper into frameworks and interactive development.",
    sources: ["React", "Tailwind", "Framer Motion"],
  },
];

const Journey = () => {
  return (
    <section className="relative text-[#ff0033] py-20">

      <h2 className={styles.sectionHeadText}>
        <GlitchText>My_Journey()</GlitchText>
      </h2>

      <div className="relative flex flex-col items-center space-y-12">
        {journeyNodes.map((node, index) => (
          <motion.div
            key={index}
            className="flex items-center w-full max-w-5xl"
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
          >
            {/* Line connector */}
            <div className="flex flex-col items-center w-12">
              <div className="w-3 h-3 rounded-full bg-[#ff0033] shadow-[0_0_10px_#ff0033] mb-2"></div>

              {index < journeyNodes.length - 1 && (
                <div className="w-1 flex-1 bg-[#ff003355]"></div>
              )}
            </div>

            {/* Node content */}
            <div
              className="bg-[#120000] border border-[#ff003355] rounded-xl p-6 ml-6 flex-1 shadow-[0_0_15px_#ff0033] hover:shadow-[0_0_25px_#ff0033] transition-all"
            >
              <p className="font-mono text-sm opacity-70 text-[#ff0033]">{node.year}</p>
              <h3 className="text-xl font-bold uppercase text-[#ff0033]">{node.title}</h3>
              <p className="mt-2 font-mono text-sm text-[#ff0033]">{node.desc}</p>

              <div className="mt-3 flex flex-wrap gap-2">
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
    </section>
  );
};

export default Journey;