import { useState } from "react";
import {
  Overview,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Projects,
  StarsCanvas,
} from "./index";

import LoadingPage from "./LoadingPage";
import About from "./About";
import Skills from "./Skills";
import JourneyRm from "./JourneyRm";
import Footer from "./layouts/Footer";
import Carousel from "./Carousel";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const handleFinish = () => {
    setShowIntro(false);
  };

  return (
    <>
      {showIntro ? (
        <LoadingPage onFinish={handleFinish} />
      ) : (
        <div className="relative min-h-screen font-mono text-white overflow-x-hidden bg-terminal">
          <Navbar />

          {/* HOME */}
          <section id="home">
            <Hero />
          </section>

          {/* ABOUT */}
          <section id="about">
            <About />
          </section>

          {/* JOURNEY */}
          <section id="journey">
            <JourneyRm />
          </section>

          {/* OVERVIEW */}
          <section id="overview">
            <Overview />
          </section>

          {/* EXPERIENCE */}
          <section id="experience">
            <Experience />
          </section>

          {/* TECH */}
          <section id="tech">
            <Tech />
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <Projects />
          </section>

          {/* SKILLS */}
          <section id="skills">
            <Skills />
          </section>

          {/* GALLERY / CAROUSEL */}
          <section id="gallery">
            <Carousel />
          </section>

          {/* CONTACT */}
          <section id="contact">
            <Contact />
          </section>

          <StarsCanvas />
          <Footer />
        </div>
      )}
    </>
  );
}
