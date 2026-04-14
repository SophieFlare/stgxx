import React, { useRef, useState, useEffect } from "react";
import { SectionWrapper } from "../../../hoc";
import GlitchText from "../../atoms/GlitchText";

const Game = () => {
  const gameRef = useRef(null);
  const dinoRef = useRef(null);
  const obstaclesRef = useRef([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [dinoY, setDinoY] = useState(0);
  const [jumping, setJumping] = useState(false);

  const gravity = 0.7;
  const jumpSpeed = 15;
  const gameSpeed = useRef(7);
  const obstacleFrequency = 2000;
  const lastObstacleTime = useRef(Date.now());

  const handleJump = () => {
    if (!jumping && !gameOver) {
      setJumping(true);
    }
  };

  // Game loop
  useEffect(() => {
    let animationFrame;

    const loop = () => {
      if (gameOver) return;

      // Dino jump physics
      setDinoY((prev) => {
        if (jumping) {
          if (prev >= 150) { // max jump height
            setJumping(false);
            return prev - gravity;
          }
          return prev + jumpSpeed - gravity;
        } else if (prev > 0) {
          return Math.max(0, prev - gravity);
        }
        return prev;
      });

      // Move obstacles
      const now = Date.now();
      obstaclesRef.current = obstaclesRef.current
        .map((obs) => ({ ...obs, x: obs.x - gameSpeed.current }))
        .filter((obs) => obs.x > -50);

      // Spawn new obstacles
      if (now - lastObstacleTime.current > obstacleFrequency) {
        const type = Math.random() < 0.2 ? "tall" : "short"; // random obstacle type
        obstaclesRef.current.push({ x: 800, type });
        lastObstacleTime.current = now;
      }

      // Collision detection
      obstaclesRef.current.forEach((obs) => {
        const dinoRect = { x: 40, y: dinoY, w: 55, h: 55 };
        const obsRect =
          obs.type === "short"
            ? { x: obs.x, y: 0, w: 30, h: 35 }
            : { x: obs.x, y: 0, w: 30, h: 60 };
        if (
          dinoRect.x < obsRect.x + obsRect.w &&
          dinoRect.x + dinoRect.w > obsRect.x &&
          dinoRect.y < obsRect.y + obsRect.h
        ) {
          setGameOver(true);
        }
      });

      // Increase score
      setScore((prev) => prev + 1);

      animationFrame = requestAnimationFrame(loop);
    };

    animationFrame = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animationFrame);
  }, [jumping, dinoY, gameOver]);

  const resetGame = () => {
    setGameOver(false);
    setScore(0);
    setDinoY(0);
    obstaclesRef.current = [];
  };

  return (
    <div
      className="cyber-dino-container"
      style={{
        width: "100%",
        padding: "4rem 0",
        textAlign: "center",
        position: "relative",
      }}
      onClick={handleJump}
    >
      {/* Inline Styles */}
      <style>{`
        .game-area {
          width: 100%;
          max-width: 800px;
          height: 300px;
          margin: 0 auto;
          position: relative;
          background: #120018;
          border: 2px solid #bb86fc66;
          overflow: hidden;
          box-shadow: 0 0 40px #ff66ff66 inset, 0 0 20px #bb86fc66 inset;
          border-radius: 12px;
          cursor: pointer;
        }
        .dino {
          width: 55px;
          height: 55px;
          background: linear-gradient(45deg, #bb86fc, #ff66ff);
          box-shadow: 0 0 15px #bb86fc, 0 0 30px #ff66ff, 0 0 45px #bb86fc inset;
          position: absolute;
          left: 40px;
          bottom: 0;
          border-radius: 10px;
          transition: transform 0.1s linear;
        }
        .obstacle {
          position: absolute;
          bottom: 0;
          width: 30px;
          background: #ff66ff;
          box-shadow: 0 0 10px #bb86fc;
        }
        .floor {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 6px;
          background: linear-gradient(90deg, #ff66ff, #bb86fc, #ff66ff);
          box-shadow: 0 0 20px #ff66ff, 0 0 15px #bb86fc inset;
        }
        .score-display {
          position: absolute;
          top: 10px;
          right: 10px;
          font-family: monospace;
          font-size: 1.5rem;
          color: #ff66ff;
          text-shadow: 0 0 8px #bb86fc, 0 0 12px #ff66ff;
        }
        .game-over-screen {
          position: absolute;
          inset: 0;
          background: rgba(10,0,20,0.95);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }
        .restart-btn {
          font-family: monospace;
          font-size: 1.4rem;
          color: #bb86fc;
          background: transparent;
          border: 2px solid #bb86fc;
          padding: 10px 25px;
          cursor: pointer;
          text-shadow: 0 0 10px #ff66ff;
          box-shadow: 0 0 15px #bb86fc inset;
          transition: 0.2s;
        }
        .restart-btn:hover {
          background: #bb86fc33;
          box-shadow: 0 0 25px #ff66ff, 0 0 35px #bb86fc inset;
        }
      `}</style>

      <div className="game-area" ref={gameRef}>
        <div
          className="dino"
          ref={dinoRef}
          style={{ transform: `translateY(-${dinoY}px)` }}
        ></div>

{obstaclesRef.current.map((obs, i) => (
  <div
    key={i}
    className="obstacle"
    style={{
      width: 0,
      height: 0,
      borderLeft: "15px solid transparent",
      borderRight: "15px solid transparent",
      borderBottom: obs.type === "tall" ? "60px solid #ff66ff" : "35px solid #ff66ff",
      position: "absolute",
      bottom: 0,
      transform: `translateX(${obs.x}px)`,
      filter: "drop-shadow(0 0 10px #bb86fc)",
    }}
  />
))}

        <div className="floor"></div>

        <div className="score-display">SCORE: {score}</div>

        {/* Game Over */}
        {gameOver && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(10, 0, 20, 0.95)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
            }}
          >
            <h1
              className="glitch-text"
              style={{
                fontSize: "4rem",
                color: "#ff66ff",
                textShadow:
                  "0 0 25px #ff66ff, 0 0 50px #bb86fc, 0 0 75px #ff66ff",
                marginBottom: "2rem",
                animation: "glitchRandom 0.3s infinite",
              }}
            >
              GAME OVER
            </h1>
            <button
              onClick={resetGame}
              style={{
                fontFamily: "monospace",
                fontSize: "1.4rem",
                color: "#bb86fc",
                background: "transparent",
                border: "2px solid #bb86fc",
                padding: "10px 25px",
                cursor: "pointer",
                textShadow: "0 0 10px #ff66ff",
                boxShadow: "0 0 15px #bb86fc inset",
                transition: "0.2s",
              }}
            >
              RESTART_PROTOCOL()
            </button>
          </div>
        )}
      </div>

      {/* Glitch Animation */}
      <style>{`
        @keyframes glitchRandom {
          0% { transform: translate(0); }
          10% { transform: translate(-2px, 1px); }
          20% { transform: translate(2px, -1px); }
          30% { transform: translate(-1px, 2px); }
          40% { transform: translate(1px, -2px); }
          50% { transform: translate(-2px, 0); }
          60% { transform: translate(1px, 1px); }
          70% { transform: translate(-1px, -1px); }
          80% { transform: translate(2px, 1px); }
          90% { transform: translate(-1px, 2px); }
          100% { transform: translate(0); }
        }
      `}</style>
    
    </div>
  );
};

export default SectionWrapper(Game, "game");
