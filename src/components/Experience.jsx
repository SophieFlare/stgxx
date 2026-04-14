import React, { useEffect, useState } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";
import "../styles/experience.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import GlitchText from "./atoms/GlitchText";
import SectionFrame from "./atoms/SectionFrame";

const HackerIcon = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    const tick = () => {
      const rows = 6;
      const cols = 6;
      setLines(
        Array.from({ length: rows }, () =>
          Array.from({ length: cols }, () =>
            Math.random() < 0.5 ? "0" : "1"
          ).join("")
        )
      );
    };
    tick();
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hacker-binary-icon">
      {lines.map((line, i) => (
        <span key={i}>{line}</span>
      ))}
    </div>
  );
};

const ExperienceCard = ({ experience, isMobile }) => {
  const [open, setOpen] = useState(!isMobile);

  useEffect(() => {
    setOpen(!isMobile);
  }, [isMobile]);

  return (
    <VerticalTimelineElement
      date={experience.date}
      contentStyle={{
        background: "transparent",
        padding: 0,
        border: "none",
        boxShadow: "none",
      }}
      contentArrowStyle={{
        borderRight: "7px solid #ff0033",
      }}
      dateClassName="timeline-date"
      iconStyle={{
        background: "#000",
        border: "1px solid #ff0033",
        boxShadow: "none",
      }}
      icon={<HackerIcon />}
    >
      <div className="terminal-frame">
        <span className="corner top left" />
        <span className="corner top right" />
        <span className="corner bottom left" />
        <span className="corner bottom right" />

        <div className="terminal-body">
          <div
            className="terminal-header"
            onClick={() => isMobile && setOpen(!open)}
          >
            <h3 className={styles.cardsHeadText}>
              {experience.title}
            </h3>
            {isMobile && <span>{open ? "−" : "+"}</span>}
          </div>

          <p className="company-name">
            {experience.company_name}
          </p>

          {open && (
            <ul className="experience-points">
              {experience.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 640);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section className="experience-section">
      <SectionFrame />

      {/* Terminal Overlay */}
      <div className="terminal-overlay" />
      <div className="scanline" />

      {/* Heading */}
      <motion.div
        variants={textVariant()}
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        className="experience-heading"
      >
        <p className={`${styles.sectionSubText} text-center`}>
          <GlitchText>Runtime</GlitchText>
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          <GlitchText>Work_Experience()</GlitchText>
        </h2>
      </motion.div>

      {/* Timeline */}
      <VerticalTimeline>
        {experiences.map((e, i) => (
          <ExperienceCard
            key={i}
            experience={e}
            isMobile={isMobile}
          />
        ))}
      </VerticalTimeline>
    </section>
  );
};

export default SectionWrapper(Experience, "experience");