import React, { useEffect, useRef } from "react";
import "./mtx.css";

const MtxRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const chars =
      "01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const fontSize = 18;
    const columns = Math.floor(width / fontSize);

    // start all drops ABOVE screen for "fall-in" effect
    const drops = Array(columns)
      .fill(0)
      .map(() => Math.random() * -height);

    const speed = 1.4;

    const draw = () => {
      // fade trail (important for matrix feel)
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#ff0033"; // 🔴 RED MATRIX
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];

        const x = i * fontSize;
        const y = drops[i];

        ctx.fillText(char, x, y);

        // reset when off screen
        if (y > height && Math.random() > 0.975) {
          drops[i] = Math.random() * -100; // restart above screen
        }

        drops[i] += speed;
      }

      requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <canvas ref={canvasRef} className="matrix-canvas" />;
};

export default MtxRain;