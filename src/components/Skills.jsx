import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./atoms/GlitchText";

import { styles } from "../styles"

import {
  reactjs,
  nodejs,
  threejs,
  tailwind,
  figma,
} from "../assets";

const highlights = [
  {
    text: "Expert in building interactive web apps using React and Next.js.",
    name: "React & Next.js",
    title: "Frontend Development",
    avatarImg: reactjs,
  },
  {
    text: "Proficient in Node.js and MongoDB for backend & database management.",
    name: "Node.js & MongoDB",
    title: "Backend Development",
    avatarImg: nodejs,
  },
  {
    text: "Experienced with Three.js for 3D animations and interactive UI.",
    name: "Three.js",
    title: "3D & WebGL",
    avatarImg: threejs,
  },
  {
    text: "Skilled in designing responsive and modern UIs using Tailwind CSS and Figma.",
    name: "Tailwind & Figma",
    title: "UI/UX Design",
    avatarImg: tailwind,
  },
];

const Skills = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden py-4 md:py-24 ">
      <div className="absolute inset-0 pointer-events-none"></div>


      <div className="container text-center mx-auto px-4 sm:px-6 relative z-10">

        {/* --- Heading --- */}
<GlitchText className={`${styles.sectionHeadText} ${styles.glowText}`}>
  Key_Skills()
</GlitchText>


        <p className="text-white/70 text-base sm:text-lg md:text-xl text-center mt-4 tracking-tight max-w-md mx-auto font-mono">
          <GlitchText>Core technologies and expertise that power my projects.</GlitchText>
        </p>

        {/* --- Horizontal Scrolling Skills --- */}
        <div className="
            flex overflow-hidden mt-10 
            [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]
            sm:[mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]
        ">
          <motion.div
            initial={{ translateX: "-50%" }}
            animate={{ translateX: "0%" }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 25,
            }}
            className="flex gap-4 sm:gap-5 pr-4 sm:pr-5 flex-none"
          >
            {[...highlights, ...highlights].map((skill, index) => (
              <div
                key={index}
                className="border border-[#BB86FC]/30 p-4 sm:p-6 md:p-10 rounded-xl 
                  bg-[rgba(187,134,252,0.15)] max-w-[220px] sm:max-w-xs md:max-w-md 
                  flex-none relative"
              >
                <div className="absolute inset-0 border border-[#BB86FC]/50 rounded-xl pointer-events-none mix-blend-overlay"></div>

                <div className="text-[14px] sm:text-lg md:text-2xl tracking-tight text-[#bb86fc] font-mono">
                  <GlitchText>{skill.text}</GlitchText>
                </div>

                <div className="flex items-center gap-3 mt-4 sm:mt-5">
                  <div className="relative">
                    <img
                      src={skill.avatarImg}
                      alt={`Icon for ${skill.name}`}
                      className="h-8 w-8 sm:h-11 sm:w-11 rounded-lg relative z-20"
                    />
                  </div>

                  <div>
                    <div className="text-[#BB86FC] text-sm sm:text-base font-semibold">
                      {skill.name}
                    </div>
                    <div className="text-white/50 text-xs sm:text-sm font-mono">
                      {skill.title}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Nodes */}
        <svg className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none hidden sm:block">
          <circle cx="10%" cy="20%" r="3" fill="#BB86FC" className="animate-pulse" />
          <circle cx="80%" cy="30%" r="3" fill="#BB86FC" className="animate-pulse delay-200" />
          <circle cx="50%" cy="70%" r="3" fill="#BB86FC" className="animate-pulse delay-400" />
        </svg>
      </div>
    </section>
  );
};

export default Skills;
