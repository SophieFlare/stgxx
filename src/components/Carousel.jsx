import React, { useEffect, useRef } from "react";

const Carousel = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    let angle = 0;
    let speed = 0.05;
    let currentSpeed = speed;

    const slider = sliderRef.current;
    if (!slider) return;

    const spin = () => {
      angle += currentSpeed;

      slider.style.transform =
        `perspective(500px) translate(-50%, -50%) rotateX(-5deg) rotateY(${angle}deg)`;

      requestAnimationFrame(spin);
    };

    spin();
  }, []);

  const images = [
    "/red/1.jpg",
    "/red/2.jpg",
    "/red/3.gif",
    "/red/4.jpg",
    "/red/5.jpg",
    "/red/6.jpg",
    "/red/7.jpg",
    "/red/8.gif",
    "/red/17.jpg",
    "/red/10.jpg",
    "/red/14.gif",
    "/red/12.jpg",
  ];

  return (
    <div id="gallery" className="banner">

      <style>{`
        .banner {
          width: 100%;
          height: 70vh;
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .slider {
          position: relative;
          width: 270px;
          height: 370px;
          transform-style: preserve-3d;
        }

        .item {
          position: absolute;
          inset: 0;
          transform:
            rotateY(calc((var(--position) - 1) * (360 / var(--quantity)) * 1deg))
            translateZ(-1200px);
        }

        .item img {
          width: 130%;
          height: 130%;
          object-fit: cover;
          transform: rotateY(180deg);
          border-radius: 12px;

          /* ONLY GLOW - NO HOVER, NO INTERACTION */
          box-shadow:
            0 0 20px rgba(255, 0, 51, 0.9),
            0 0 60px rgba(255, 0, 51, 0.6),
            0 0 120px rgba(255, 0, 51, 0.3);
        }
      `}</style>

      {/* ROTATING CARDS */}
      <div
        className="slider"
        ref={sliderRef}
        style={{ "--quantity": images.length }}
      >
        {images.map((img, i) => (
          <div className="item" key={i} style={{ "--position": i + 1 }}>
            <img src={img} alt="" draggable="false" />
          </div>
        ))}
      </div>

    </div>
  );
};

export default Carousel;