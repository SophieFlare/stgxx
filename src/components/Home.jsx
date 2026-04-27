import React from "react";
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
  return (
    <div className="bg-terminal text-white min-h-screen relative">

      {/* BACKGROUND */}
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
  );
}