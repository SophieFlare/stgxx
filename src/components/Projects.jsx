import React, { useState, useEffect, useRef } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles, terminalBorders } from "../styles"; // <-- terminalBorders imported
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame"

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  isMobile,
  cardHeight,
}) => {
  const [open, setOpen] = useState(!isMobile);

  useEffect(() => {
    if (isMobile) setOpen(false);
    else setOpen(true);
  }, [isMobile]);

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      className="relative"
    >
      <Tilt
        options={{
          max: 25,
          scale: 1,
          speed: 400,
        }}
      >
        {/* ================= Terminal-style wrapper START ================= */}
        <div
          className="terminal-frame"
          style={{
            ...terminalBorders.card, // <-- applied reusable terminal border styles
            height: !isMobile && cardHeight ? `${cardHeight}px` : "auto",
          }}
        >
          {/* Corners using reusable terminal border styles */}
          <span
            className="corner top left"
            style={{
              ...terminalBorders.corners,
              ...terminalBorders.cornerPositions.topLeft,
            }}
          />
          <span
            className="corner top right"
            style={{
              ...terminalBorders.corners,
              ...terminalBorders.cornerPositions.topRight,
            }}
          />
          <span
            className="corner bottom left"
            style={{
              ...terminalBorders.corners,
              ...terminalBorders.cornerPositions.bottomLeft,
            }}
          />
          <span
            className="corner bottom right"
            style={{
              ...terminalBorders.corners,
              ...terminalBorders.cornerPositions.bottomRight,
            }}
          />

          {/* Card content */}
          <div className="flex flex-col justify-between h-full">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => isMobile && setOpen(!open)}
            >
              <h3 className="text-[#bb86fc] font-bold text-[20px] sm:text-[22px]">
                <GlitchText>{name}</GlitchText>
              </h3>
              {isMobile && (
                <button className="text-[#74f6ff] font-bold text-lg">
                  {open ? "−" : "+"}
                </button>
              )}
            </div>

            {(!isMobile || open) && (
              <div className="flex flex-col justify-between flex-1 mt-3">
                <div>
                  <div className="relative w-full h-[150px] sm:h-[180px] flex-shrink-0 rounded-2xl overflow-hidden group">
                    <img
                      src={image}
                      alt="project_image"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    <div
                      className="
                        hidden sm:block
                        absolute inset-0 bg-purple-500/40 backdrop-blur-sm rounded-2xl pointer-events-none
                        group-hover:opacity-0 transition-opacity duration-500
                      "
                    ></div>
                    <div className="absolute inset-0 flex justify-end m-3 card-img_hover z-20">
                      <div
                        onClick={() =>
                          window.open(source_code_link, "_blank")
                        }
                        className="w-10 h-10 rounded-full flex justify-center items-center cursor-pointer
                                   bg-[#915EFF]/20 hover:bg-[#915EFF]/40 transition"
                      >
                        <i className="fa-solid fa-link text-white text-[16px]"></i>
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 text-white text-[12px] sm:text-[13px] leading-snug">
                    {description}
                  </p>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <p
                      key={`${name}-${tag.name}`}
                      className={`text-[12px] ${tag.color}`}
                    >
                      #{tag.name}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        {/* ================= Terminal-style wrapper END ================= */}
      </Tilt>
    </motion.div>
  );
};

const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [cardHeight, setCardHeight] = useState(0);
  const firstCardRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (firstCardRef.current) {
      setCardHeight(firstCardRef.current.offsetHeight);
    }
  }, [isMobile]);

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden
                    px-6 sm:px-16 py-16">
      <SectionFrame />
      <div className="terminal-overlay"></div>

      <motion.div
        variants={textVariant()}
        className="relative z-10 text-center px-6 sm:px-16"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className={`${styles.sectionSubText} mb-2`}>
          <GlitchText>RunTime</GlitchText>
        </p>

        <h2 className={`${styles.sectionHeadText} leading-tight`}>
          <GlitchText>Projects()</GlitchText>
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-3 text-[#bb86fc] text-[16px] sm:text-[17px] max-w-3xl leading-[28px] relative z-10 font-mono text-center mx-auto"
      >
        Following projects showcase my skills and experience through real-world examples...
      </motion.p>

      <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 relative z-10">
        {projects.map((project, index) => (
          <div
            key={`project-${index}`}
            ref={index === 0 ? firstCardRef : null} // measure first card
          >
            <ProjectCard
              index={index}
              {...project}
              isMobile={isMobile}
              cardHeight={cardHeight}
            />
          </div>
        ))}
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none neon-grid z-0"></div>
    </section>
  );
};

export default SectionWrapper(Projects, "projects");
