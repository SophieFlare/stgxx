import { useEffect, useState, useRef } from "react";
import { useAudio } from "./ui/devices/audio/AudiotContext";

const chars = "☺Σ×Π#-_¯—→↓↑←0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZ";

const LoadingPage = ({ onFinish }) => {
  const { startMusic } = useAudio();

  const [typedText, setTypedText] = useState("");
  const [typedParagraph, setTypedParagraph] = useState("");
  const [showButton, setShowButton] = useState(false);
  const [started, setStarted] = useState(false);

  const fullText = "HELLO_WORLD";
  const paragraphText = "NETWORKING / PROGRAMMING";

  const titleRef = useRef(null);
  const paragraphRef = useRef(null);

  // ---------------- TYPE TITLE ----------------
  useEffect(() => {
    let index = 0;

    const typingInterval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;

      if (index >= fullText.length) {
        clearInterval(typingInterval);

        // paragraph typing
        let pIndex = 0;
        const paragraphInterval = setInterval(() => {
          setTypedParagraph(paragraphText.slice(0, pIndex + 1));
          pIndex++;

          if (pIndex >= paragraphText.length) {
            clearInterval(paragraphInterval);
          }
        }, 28);

        setTimeout(() => setShowButton(true), 800);
      }
    }, 120);

    return () => clearInterval(typingInterval);
  }, []);

  // ---------------- GLITCH TITLE ----------------
  useEffect(() => {
    if (!titleRef.current) return;
    if (!typedText) return;

    const interval = setInterval(() => {
      const arr = typedText.split("");

      for (let i = 0; i < Math.min(3, arr.length); i++) {
        const randChar = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = randChar;
      }

      titleRef.current.textContent = arr.join("");
    }, 60);

    return () => clearInterval(interval);
  }, [typedText]);

  // ---------------- GLITCH PARAGRAPH ----------------
  useEffect(() => {
    if (!paragraphRef.current) return;
    if (!typedParagraph) return;

    const interval = setInterval(() => {
      const arr = typedParagraph.split("");

      for (let i = 0; i < Math.min(2, arr.length); i++) {
        const randChar = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = randChar;
      }

      paragraphRef.current.textContent = arr.join("");
    }, 60);

    return () => clearInterval(interval);
  }, [typedParagraph]);

  // ---------------- START BUTTON ----------------
  const handleButtonClick = async () => {
    if (started) return; // ❌ prevent double click

    setStarted(true);

    try {
      await startMusic(); // ✅ controlled by context
    } catch (err) {
      console.error("Audio failed:", err);
    }

    onFinish();
  };

  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center select-none relative overflow-hidden">

      <h1
        ref={titleRef}
        className="font-mono text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#ff0b34] uppercase font-black tracking-widest drop-shadow-[0_0_35px_#ff5e89]"
      >
        {typedText}
      </h1>

      <p
        ref={paragraphRef}
        className="mt-4 sm:mt-6 text-center text-sm sm:text-base md:text-xl lg:text-2xl text-white font-mono max-w-xl drop-shadow-[0_0_25px_#9560e9]"
      >
        {typedParagraph}
      </p>

      {showButton && (
        <button
          onClick={handleButtonClick}
          disabled={started}
          className="mt-6 sm:mt-10 px-5 py-3 border-2 border-[#ff0b34]
                     bg-[#1a0005] text-[#ff0b34] rounded-lg font-mono
                     transition-all duration-300 hover:scale-110
                     hover:bg-[#ff0b3422]
                     shadow-[0_0_10px_#ff0b34,0_0_25px_#ff0b34]"
        >
          <span className="animate-pulse">
            {started ? "LOADING..." : "START:80"}
          </span>
        </button>
      )}
    </div>
  );
};

export default LoadingPage;