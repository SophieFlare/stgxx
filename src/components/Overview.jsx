import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="w-full xs:w-[130px] sm:w-[150px] md:w-[220px]">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="
        w-full p-[1px]
        bg-[#120000]
        rounded-2xl
        relative overflow-hidden
        transition-all duration-300
        hover:shadow-[0_0_20px_rgba(255,0,51,0.6),0_0_40px_rgba(255,0,51,0.85)]
      "
    >
      <div
        options={{ max: 45, scale: 1, speed: 450 }}
        className="
          bg-[#050000]
          py-5 px-6
          h-[120px] xs:h-[130px] sm:h-[150px] md:h-[190px]
          flex flex-col justify-evenly items-center
          border border-[#ff0033]
          rounded-2xl
          relative overflow-hidden
          transition-all duration-300
          hover:border-[#ff0033]
        "
      >
        {/* ICON */}
        <img
          src={icon}
          alt={title}
          className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 object-contain z-10"
        />

        {/* TITLE */}
        <h3
          className="
            text-[#ff0033]
            font-bold text-center z-10
            text-[10px] xs:text-[12px] sm:text-[14px] md:text-[16px]
          "
        >
          <GlitchText>{title}</GlitchText>
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const Overview = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#050000]
                 px-4 sm:px-16 py-8 sm:py-10"
    >
      {/* Section Frame */}
      <SectionFrame inset="0rem" />

      {/* INLINE CSS */}
      <style>{`
        .terminal-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255,0,51,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,0,51,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          z-index: 0;
          pointer-events: none;
        }

        .scanline {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            transparent,
            transparent 2px,
            rgba(255,0,51,0.04) 3px
          );
          mix-blend-mode: overlay;
          animation: scan 6s linear infinite;
          z-index: 0;
          pointer-events: none;
        }

        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>

      {/* Overlays */}
      <div className="terminal-overlay" />
      <div className="scanline" />

      {/* Content */}
      <div className="relative z-20 text-center">

        {/* Heading */}
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>
            <GlitchText>Introduction</GlitchText>
          </p>

          <h2 className={styles.sectionHeadText}>
            <GlitchText>Overview()</GlitchText>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-4 text-[#ffffff] text-[15px] xs:text-[16px] sm:text-[17px] md:text-[18px]
                     max-w-3xl leading-[26px] xs:leading-[28px] sm:leading-[30px]
                     font-mono mx-auto"
        >
          <GlitchText>
           I am a self-taught full-stack developer who learned by building, breaking, and solving.
No shortcuts, no guidance — just systems, problems, and persistence.

I work with JavaScript, Python, SQL, and modern frameworks, and I’m comfortable in terminal-based environments.
I understand not just code, but how systems function — from computer architecture to networking and the OSI model.

Right now, I am pushing deeper into networking and infrastructure.
For me, technology isn’t just work — it’s a system I’m wired to understand. </GlitchText>
        </motion.p>

        {/* SERVICES */}
        <div className="mt-12 sm:mt-20 
                        grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-10 uppercase">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-wrapper w-[100%] sm:w-[200px] h-[200px] flex items-center justify-center"
            >
              <ServiceCard index={index} {...service} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SectionWrapper(Overview, "overview");