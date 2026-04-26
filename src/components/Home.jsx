import React, { useState } from "react";
import LoadingPage from "./LoadingPage";
import StarsBg from "./atoms/StarsBg";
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

export default function Home() {
  const [showIntro, setShowIntro] = useState(() => {
    const loaded = sessionStorage.getItem("loaded") === "true";
    const admin = sessionStorage.getItem("admin") === "true";

    // ❗ skip intro if either normal load OR admin bypass exists
    return !(loaded || admin);
  });

  const handleFinish = () => {
    sessionStorage.setItem("loaded", "true");
    setShowIntro(false);
  };

  return (
    <>
      {showIntro ? (
        <LoadingPage onFinish={handleFinish} />
      ) : (
        <div className="bg-terminal text-white min-h-screen relative">
       
          
          <StarsBg />
           <div className="relative z-10">


           
           <Navbar />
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
        </div>
      )}
    </>
  );
}