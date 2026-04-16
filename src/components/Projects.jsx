import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame";

const Projects = () => {
  return (
 <section
  className="relative w-full flex items-center justify-center overflow-hidden px-6 py-24"
>
      {/* FRAME + OVERLAY */}
      <SectionFrame />
      <div className="terminal-overlay"></div>

      {/* CENTER CONTENT */}
      <motion.div
        variants={textVariant()}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* TITLE */}
        <h2 className={`${styles.sectionHeadText} tracking-widest`}>
          <GlitchText>Projects()</GlitchText>
        </h2>

        {/* SUBTEXT */}
        <p className="mt-4 text-[#ff0033aa] text-sm sm:text-base font-mono tracking-wider max-w-xl">
          SYSTEM ARCHIVE · REAL BUILDS · FULLSTACK DEVELOPMENT · 3D ENGINEERING
        </p>

        {/* BIG BUTTON */}
        <button
          onClick={() => (window.location.href = "/pages/projectss")}
          className="
            mt-10 w-[260px] sm:w-[320px] py-4
            border border-[#ff0033]
            text-[#ff0033] text-sm sm:text-base tracking-[0.3em]
            bg-black/40 rounded-md

            transition-all duration-300

            hover:bg-[#ff0033]
            hover:text-black
            hover:shadow-[0_0_30px_#ff0033]

            active:scale-95
          "
        >
          ENTER PROJECTS
        </button>
      </motion.div>

      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 pointer-events-none opacity-10 neon-grid z-0"></div>
    </section>
  );
};

export default SectionWrapper(Projects, "projects");