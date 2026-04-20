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

import { createConnection } from "./network/Connection";

let hasLoadedOnce = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(!hasLoadedOnce);

  const [userLogs, setUserLogs] = useState([]);
  const [sopoLogs, setSopoLogs] = useState([]);

  // ✅ FIX: MISSING STATE (THIS WAS BREAKING EVERYTHING)
  const [isConnected, setIsConnected] = useState(false);

  const connection = createConnection({
    setUserLogs,
    setSopoLogs,
    isConnected,
    setIsConnected,
  });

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

          {/* USER TERMINAL */}
          <UserTerminal onSend={connection.execute} />

          {/* SOPO TERMINAL */}
          <SoposTerm logs={sopoLogs} />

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