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

import Terminal from "./layouts/terminal/Terminal";
import SoposTerm from "./server/SoposTerm";

import { createRouter } from "./network/router";
import { createPacket } from "./network/client";

let hasLoadedOnce = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(!hasLoadedOnce);

  // ✅ logs state MUST be inside component
  const [userLogs, setUserLogs] = useState([]);
  const [sopoLogs, setSopoLogs] = useState([]);

  // ✅ router MUST be inside component
  const router = createRouter({ setUserLogs, setSopoLogs });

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
          <Terminal
            logs={userLogs}
            onSend={(input) => {
              const packet = createPacket(input);

              setUserLogs((prev) => [...prev, `$ ${input}`]);

              router.routePacket(packet);
            }}
          />

          {/* SOPO TERMINAL */}
          <SoposTerm logs={sopoLogs} />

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