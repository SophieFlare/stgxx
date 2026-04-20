import { useState } from "react";
import LoadingPage from "./LoadingPage";

import Navbar from "./layouts/Navbar";
import Hero from "./Hero";
import About from "./About";
import Journey from "./Journey";
import Overview from "./Overview";
import Experience from "./Experience";
import Tech from "./Tech";
import Projects from "./Projects";
import Skills from "./Skills";
import Carousel from "./Carousel";
import Footer from "./layouts/Footer";

import UserTerminal from "./network/terminal/UserTerminal";
import SoposTerm from "./network/SoposTerm";


let hasLoadedOnce = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(!hasLoadedOnce);

  const [userLogs, setUserLogs] = useState([]);


  const handleFinish = () => {
    hasLoadedOnce = true;
    setShowIntro(false);
  };

  return (
    <>
      {showIntro ? (
        <LoadingPage onFinish={handleFinish} />
      ) : (
        <div className="bg-terminal text-white min-h-screen">

          <Navbar />

  

          {/* PAGE CONTENT */}
          <Hero />
          <About />
          <Journey />
          <Overview />
          <Experience />
          <Tech />
          <Projects />
          <Skills />
          <Carousel />
          <Footer />

        </div>
      )}
    </>
  );
}