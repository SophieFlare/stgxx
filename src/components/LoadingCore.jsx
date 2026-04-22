import { useEffect, useState, useRef } from "react";
import { useAudio } from "./ui/devices/audio/AudiotContext";
import StartBtn from "./StartBtn";
import { on } from "./network/terminal/eventBus";

const chars = "☺Σ×Π#-_¯—→↓↑←0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZ";

const LoadingCore = ({ onFinish }) => {
  const { startMusic } = useAudio();

  const [typedText, setTypedText] = useState("");
  const [typedParagraph, setTypedParagraph] = useState("");
  const [showButton, setShowButton] = useState(false);

  const [started, setStarted] = useState(false);
  const [startUnlocked, setStartUnlocked] = useState(false);

  const fullText = "HELLO_WORLD";
  const paragraphText = "NETWORKING / PROGRAMMING";

  const titleRef = useRef(null);
  const paragraphRef = useRef(null);

  // ---------------- UNLOCK LISTENER ----------------
  useEffect(() => {
    const unsubscribe = on("CONNECT_SOPO", () => {
      setStartUnlocked(true);
    });

    return () => unsubscribe();
  }, []);

  // ---------------- TYPE TITLE ----------------
  useEffect(() => {
    let index = 0;

    const typingInterval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;

      if (index >= fullText.length) {
        clearInterval(typingInterval);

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
    if (!titleRef.current || !typedText) return;

    const interval = setInterval(() => {
      const arr = typedText.split("");

      for (let i = 0; i < Math.min(3, arr.length); i++) {
        const rand = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = rand;
      }

      titleRef.current.textContent = arr.join("");
    }, 60);

    return () => clearInterval(interval);
  }, [typedText]);

  // ---------------- GLITCH PARAGRAPH ----------------
  useEffect(() => {
    if (!paragraphRef.current || !typedParagraph) return;

    const interval = setInterval(() => {
      const arr = typedParagraph.split("");

      for (let i = 0; i < Math.min(2, arr.length); i++) {
        const rand = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = rand;
      }

      paragraphRef.current.textContent = arr.join("");
    }, 60);

    return () => clearInterval(interval);
  }, [typedParagraph]);

  // ---------------- START ----------------
  const handleStart = async () => {
    if (!startUnlocked || started) return;

    setStarted(true);

    try {
      await startMusic();
    } catch (err) {
      console.error(err);
    }

    onFinish?.();
  };

  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center overflow-hidden">

      <h1 ref={titleRef} className="text-7xl text-red-500 font-mono">
        {typedText}
      </h1>

      <p ref={paragraphRef} className="text-white mt-4">
        {typedParagraph}
      </p>

      {showButton && (
        <StartBtn
          unlocked={startUnlocked}
          started={started}
          onClick={handleStart}
        />
      )}

    </div>
  );
};

export default LoadingCore;