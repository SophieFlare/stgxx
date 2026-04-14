import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function HackBG() {
  const [pixels, setPixels] = useState([]);
  const [streaks, setStreaks] = useState([]);

  // Create flickering pixels
  useEffect(() => {
    const generatePixels = () => {
      const numPixels = 200; // more for full screen coverage
      const newPixels = Array.from({ length: numPixels }).map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        delay: Math.random() * 5,
      }));
      setPixels(newPixels);
    };

    generatePixels();
    window.addEventListener("resize", generatePixels);
    return () => window.removeEventListener("resize", generatePixels);
  }, []);

  // Create moving glitch streaks
  useEffect(() => {
    const generateStreaks = () => {
      const newStreaks = Array.from({ length: 15 }).map(() => ({
        width: Math.random() * 200 + 50,
        top: Math.random() * window.innerHeight,
  duration: Math.random() * 7 + 8, 
        delay: Math.random() * 5,
      }));
      setStreaks(newStreaks);
    };

    generateStreaks();
    window.addEventListener("resize", generateStreaks);
    return () => window.removeEventListener("resize", generateStreaks);
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-[rgb(13,0,26)] overflow-hidden pointer-events-none">
      {/* Flickering pixels */}
      {pixels.map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-purple-400"
          style={{
            width: p.size,
            height: p.size,
            top: p.y,
            left: p.x,
            borderRadius: "50%",
          }}
          animate={{ opacity: [p.opacity, 0, p.opacity] }}
          transition={{ duration: 2, repeat: Infinity, delay: p.delay }}
        />
      ))}

      {/* Scanlines */}
      <div
        className="absolute inset-0"
        style={{
          background: `repeating-linear-gradient(
            to bottom,
            rgba(255,255,255,0.02),
            rgba(255,255,255,0.02) 1px,
            transparent 1px,
            transparent 3px
          )`,
          mixBlendMode: "overlay",
        }}
      />

      {/* Moving glitch streaks */}
      {streaks.map((s, i) => (
        <motion.div
          key={i}
          className="absolute bg-pink-400/50"
          style={{
            width: s.width,
            height: 1,
            top: s.top,
            left: -s.width, // start fully offscreen
          }}
          animate={{ x: [0, window.innerWidth + s.width] }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
