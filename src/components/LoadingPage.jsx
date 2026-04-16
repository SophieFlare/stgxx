import { useEffect, useState, useRef } from "react";
import { useAudio } from './ui/devices/audio/AudiotContext';

const chars = "☺Σ×Π#-_¯—→↓↑←0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZ";

const LoadingPage = ({ onFinish }) => {
  const { startMusic, audioRef } = useAudio();
  const [typedText, setTypedText] = useState("");
  const [typedParagraph, setTypedParagraph] = useState("");
  const [showButton, setShowButton] = useState(false);

  const fullText = "HELLO WORLD";
  const paragraphText = "Welcome to my 3D PORTFOLIO";

  const titleRef = useRef(null);
  const paragraphRef = useRef(null);

  // Typing effect for title
  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(typingInterval);

        // Paragraph typing
        let pIndex = 0;
        const paragraphInterval = setInterval(() => {
          setTypedParagraph(paragraphText.slice(0, pIndex + 1));
          pIndex++;
          if (pIndex >= paragraphText.length) clearInterval(paragraphInterval);
        }, 28);

        // Show START button after typing
        setTimeout(() => setShowButton(true), 1000);
      }
    }, 150);

    return () => clearInterval(typingInterval);
  }, []);

  // Glitch effects for title
  useEffect(() => {
    if (!titleRef.current) return;
    const interval = setInterval(() => {
      if (!typedText) return;
      const arr = typedText.split("");
      for (let i = 0; i < Math.min(3, arr.length); i++) {
        const randChar = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = randChar;
      }
      titleRef.current.innerText = arr.join("");
    }, 50);

    return () => clearInterval(interval);
  }, [typedText]);

  // Glitch effects for paragraph
  useEffect(() => {
    if (!paragraphRef.current) return;
    const interval = setInterval(() => {
      if (!typedParagraph) return;
      const arr = typedParagraph.split("");
      for (let i = 0; i < Math.min(2, arr.length); i++) {
        const randChar = chars[Math.floor(Math.random() * chars.length)];
        const pos = Math.floor(Math.random() * arr.length);
        if (arr[pos] !== " ") arr[pos] = randChar;
      }
      paragraphRef.current.innerText = arr.join("");
    }, 50);

    return () => clearInterval(interval);
  }, [typedParagraph]);

  // ✅ Fixed click handler
  const handleButtonClick = () => {
    if (audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => console.log("Music started"))
          .catch((err) => console.error("Audio blocked by browser", err));
      }
    }
    setShowButton(false);
    onFinish();
  };

  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center select-none relative overflow-hidden">
      <h1
        ref={titleRef}
        className="font-mono text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#ff0b34] uppercase font-black tracking-widest relative z-10 drop-shadow-[0_0_35px_#ff5e89]"
      >
        {typedText}
      </h1>

      <p
        ref={paragraphRef}
        className="mt-4 sm:mt-6 text-center text-sm sm:text-base md:text-xl lg:text-2xl text-[#ffffff] font-mono max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl relative z-10 drop-shadow-[0_0_25px_#9560e9]"
      >
        {typedParagraph}
      </p>

      {showButton && (
        <button
          onClick={handleButtonClick}
         className="mt-6 sm:mt-10 px-4 sm:px-7 py-2 sm:py-3 
border-2 border-[#ff0b34] 
bg-[#1a0005] 
text-[#ff0b34] 
rounded-lg font-mono text-sm sm:text-base md:text-lg 
transition-all duration-300 transform 
hover:scale-110 hover:-translate-y-0.5 
hover:bg-[#ff0b3422] 
hover:shadow-[0_0_15px_#ff0b34,0_0_35px_#ff2a55,0_0_60px_#ff5e89] 
shadow-[0_0_10px_#ff0b34,0_0_25px_#ff0b34]" >
          <span className="animate-pulse">START</span>
        </button>
      )}

      {/* Audio element mounted immediately */}
      <audio ref={audioRef} loop>
        <source src="/audio/Magic_Spells.mp3" type="audio/mp3" />
      </audio>
    </div>
  );
};

export default LoadingPage;
