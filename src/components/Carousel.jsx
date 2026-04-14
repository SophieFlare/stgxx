import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Carousel = () => {
  const sliderRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let angle = 0;
    let speed = 0.05;
    let slowSpeed = 0.01;
    let currentSpeed = speed;

    const slider = sliderRef.current;

    const spin = () => {
      angle += currentSpeed;
      slider.style.transform =
        `perspective(500px) translate(-50%, -50%) rotateX(-5deg) rotateY(${angle}deg)`;
      requestAnimationFrame(spin);
    };

    spin();

    slider.addEventListener("mouseenter", () => {
      currentSpeed = slowSpeed;
    });

    slider.addEventListener("mouseleave", () => {
      currentSpeed = speed;
    });
  }, []);

  const images = [
    "/carousel/purple_1.jpg",
    "/carousel/purple_2.jpg",
    "/carousel/purple_3.jpg",
    "/carousel/purple_4.jpg",
    "/carousel/purple_5.jpg",
    "/carousel/purple_6.jpg",
    "/carousel/purple_7.jpg",
    "/carousel/purple_8.jpg",
    "/carousel/purple_9.jpg",
    "/carousel/purple_10.jpg",
    "/carousel/1.png",
    "/carousel/1.png",
    "/carousel/3.png",
    "/carousel/4.jpg",
    "/carousel/5.jpg",
  ];

  const goNext = () => {
    setSelected((prev) => ({
      img: images[(prev.index + 1) % images.length],
      index: (prev.index + 1) % images.length
    }));
  };

  const goPrev = () => {
    setSelected((prev) => ({
      img: images[(prev.index - 1 + images.length) % images.length],
      index: (prev.index - 1 + images.length) % images.length
    }));
  };

  return (
    <div className="banner">

{/* -------------------- STYLES -------------------- */}
<style>{`
  /* Glowing Text */
  .glow-text {
    font-size: 3rem;
    font-weight: 900;
    color: #fff;
    text-shadow:
      0 0 10px rgba(255, 255, 255, 0.8),
      0 0 20px rgba(150, 0, 255, 0.8),
      0 0 40px rgba(120, 0, 255, 1),
      3px 3px 0 #000,
      6px 6px 0 #111;
    text-align: center;
    margin-bottom: 50px;
  }

  .perspective-3d {
    transform-style: preserve-3d;
    perspective: 800px;
  }

  .banner {
    width: 100%;
    height: 100vh;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .slider {
    position: relative;
    width: 270px;
    height: 370px;
    transform-style: preserve-3d;
    pointer-events: none;
  }

  .item {
    position: absolute;
    inset: 0;
    transform:
      rotateY(calc((var(--position) - 1) * (360 / var(--quantity)) * 1deg))
      translateZ(-1200px);
    transition: transform 0.35s ease;
    pointer-events: auto;
  }

  .item img {
    width: 130%;
    height: 130%;
    object-fit: cover;
    transform: rotateY(180deg);
    border-radius: 12px;
    transition:
      transform 0.35s ease,
      filter 0.35s ease,
      box-shadow 0.35s ease;
    box-shadow: 0 0 30px rgba(187, 134, 252, 0.5);
    pointer-events: auto;
    cursor: pointer;
  }

  .item:hover img {
    transform: rotateY(180deg) scale(1.15);
    filter: brightness(1.25) saturate(1.4);
    box-shadow:
      0 0 25px rgba(187, 134, 252, 0.9),
      0 0 60px rgba(187, 134, 252, 0.7),
      0 0 120px rgba(187, 134, 252, 0.5);
  }

  .item:hover {
    transform:
      rotateY(calc((var(--position) - 1) * (360 / var(--quantity)) * 1deg))
      translateZ(-1180px)
      scale(1.05);
    z-index: 999;
  }

  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(10, 10, 15, 0.65);
    backdrop-filter: blur(12px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999999;
  }

  .focusCard {
   position: relative;
    width: 420px;
    background: rgba(20, 20, 35, 0.85);
    border-radius: 18px;
    padding: 22px;
    text-align: center;
    box-shadow: 0 0 50px rgba(187, 134, 252, 0.4);
    position: relative;
  }

  .focusCard img {
    width: 100%;
    height: 260px;
    object-fit: cover;
    border-radius: 14px;
    margin-bottom: 18px;
    box-shadow:
      0 0 30px rgba(187, 134, 252, 0.7),
      0 0 80px rgba(187, 134, 252, 0.5);
  }

  .focusTitle {
    font-size: 1.6rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 8px;
    letter-spacing: 1.5px;
  }

  .focusDesc {
    color: #d4ccff;
    font-size: 1rem;
    margin-bottom: 18px;
  }

  .closeBtn {
   position: absolute;
    padding: 20px 22px;
  top: 10px;          /* distance from top */
  right: 10px;     
    color: #fff;
    font-weight: 600;
    cursor: pointer;
    transition: 0.25s ease;
  }

  .closeBtn:hover {
text-shadow:
    0 0 5px #fff,
    0 0 10px #7b4aff,
    0 0 20px #7b4aff,
    0 0 30px #915EFF;
  }

  .navArrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 2.4rem;
    font-weight: 600;
    color: #b9a0ff;
    cursor: pointer;
    user-select: none;
    padding: 10px 14px;
    border-radius: 10px;
    background: rgba(40, 30, 70, 0.45);
    backdrop-filter: blur(4px);
    transition: 0.2s ease;
    z-index: 9999999;
  }

  .navArrow:hover {
    color: #fff;
    background: rgba(80, 60, 140, 0.6);
  }

  .leftArrow {
    left: -70px;
  }

  .rightArrow {
    right: -70px;
  }
`}</style>

{/* -------------------- GLOWING HEADER -------------------- 
<h1 className="glow-text perspective-3d">3D_Dimension()</h1>*/}

{/* -------------------- MAIN ROTATING CARDS -------------------- */}
<div className="slider" ref={sliderRef} style={{ "--quantity": images.length }}>
  {images.map((img, i) => (
    <div className="item" key={i} style={{ "--position": i + 1 }}>
      <img src={img} alt="" onClick={() => setSelected({ img, index: i })} />
    </div>
  ))}
</div>

{/* -------------------- CLICKED CARD POPUP -------------------- */}
<AnimatePresence>
  {selected && (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="focusCard"
        initial={{ scale: 0.6, opacity: 0, y: 60 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* CLOSE BUTTON INSIDE TOP-RIGHT */}
        <button
          className="closeBtn"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            padding: '6px 12px',
            fontSize: '1rem',
          }}
          onClick={() => setSelected(null)}
        >
          x
        </button>

        {/* IMAGE */}
        <img src={selected.img} alt="selected" />

        {/* TITLE */}
        <h2 className="focusTitle">Card Title</h2>

        {/* DESCRIPTION */}
        <p className="focusDesc">
          Minimalistic description for this card goes right here.
        </p>
      </motion.div>

      {/* NAVIGATION ARROWS OUTSIDE CARD */}
      <div
        className="navArrow leftArrow"
        style={{ left: '40px', top: '50%', transform: 'translateY(-50%)' }}
        onClick={goPrev}
      >
        ‹
      </div>
      <div
        className="navArrow rightArrow"
        style={{ right: '40px', top: '50%', transform: 'translateY(-50%)' }}
        onClick={goNext}
      >
        ›
      </div>
    </motion.div>
  )}
</AnimatePresence>


</div>
  );
};

export default Carousel;
