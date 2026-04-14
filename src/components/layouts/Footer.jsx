import React, { useState } from "react";
import GlitchText from "../atoms/GlitchText";
import "../../styles/footer.css";

const Footer = () => {
  const [flash, setFlash] = useState(false);
  const [clickFlash, setClickFlash] = useState(false);
  const [messages, setMessages] = useState([]);
  const [showFinalText, setShowFinalText] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);

  const hackerLines = [
    "⚠ MALWARE INSTALLED",
    "⚠ SYSTEM BREACH DETECTED",
    "⚠ YOU GOT HACKED",
    "⚠ THANK YOU FOR VISITING",
  ];

  const handleClick = () => {
    setClickFlash(true);
    setMessages([]);
    setShowFinalText(false);
    setShowTerminal(false); // Reset terminal before starting new sequence

    // stronger scary white flash
    setTimeout(() => setClickFlash(false), 400);

    let i = 0;
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, hackerLines[i]]);
      i++;
      if (i >= hackerLines.length) {
        clearInterval(interval);
        setTimeout(() => setShowFinalText(true), 600); // final big text
      }
    }, 500);
  };

  const handleReturnLobby = () => {
    setMessages([]); // Reset hacker messages
    setShowFinalText(false); // Hide final text
    setShowTerminal(true); // Show terminal overlay after returning to lobby
    window.scrollTo({ top: 0, behavior: "smooth" }); // Immediately scroll when returning to lobby
  };

  const handleConfirmReturnToLobby = () => {
    // Hide terminal overlay first
    setShowTerminal(false);

    // Delay scroll effect to the top
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to top smoothly after clicking "Y"
    }, 500); // 500ms delay before scrolling, you can adjust the timing as you like
  };

  return (
    <>
      {/* Footer */}
<footer className="w-full bg-[#0a0010] border-t border-[#915EFF]/50 py-6 flex justify-center mt-0">


        <div
          className={`footer-text chaotic ${flash ? "flash" : ""}`}
          onMouseEnter={() => setFlash(true)}
          onMouseLeave={() => setFlash(false)}
          onClick={handleClick}
        >
      <GlitchText
  className="
    text-[#ab67f3]
    font-mono font-bold uppercase
    text-3xl
    whitespace-nowrap        /* ❗ prevents wrapping */
    inline-block             /* ❗ needed so absolute glitch layer doesn't expand */
    text-center
  "
>
  → Let's_Work_tgtr!()
</GlitchText>

        </div>
      </footer>

      {/* Click flash overlay — scary white */}
      {clickFlash && (
        <div className="click-flash fixed inset-0 bg/pink/95 z-50 flex items-center justify-center animate-flicker-white">
          <div className="warning-logo text-[#ffffff] text-7xl font-bold animate-warningPulse">
            ⚠
          </div>
        </div>
      )}
{messages.length > 0 && !showFinalText && (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/90 glitch-screen">
    
    {/* Terminal Panel */}
    <div className="terminal-panel bg-[#0a0010] border border-[#915EFF] rounded-lg p-8 w-[90%] max-w-3xl shadow-xl">
      
      {/* 404 ERROR header */}
      <div className="text-center mb-6">
        <p className="text-[#8248d4] text-5xl font-bold glitch-404 animate-glitch404">
          ERROR_404
        </p>
        <p className="text-[#bb86fc] text-xl opacity-80 mt-2">
          System malfunction detected...
        </p>
      </div>

      {/* Hacker logs */}
      <div className="terminal-text space-y-3 font-mono text-[#BB86FC] text-2xl">
        {messages.map((msg, i) => (
          <p key={i} className="animate-type" style={{ animationDelay: `${i * 0.5}s` }}>
            {msg}
          </p>
        ))}
      </div>

      {/* Scanner line */}
      <div className="scanner-line-full absolute left-0 w-full"></div>
    </div>

  </div>
)}


 {/* Final big text */}
{showFinalText && (
  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-4 sm:px-6">
    <GlitchText className="text-[#BB86FC] font-extrabold text-center 
                          text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
      SF_TechieGirl
    </GlitchText>

    <button
      className="lobby-btn mt-6 xs:mt-8 sm:mt-10 text-[16px] xs:text-[18px] sm:text-[20px] md:text-[22px] 
                 font-bold tracking-wide font-mono px-4 py-2 sm:px-6 sm:py-3 rounded-lg"
      onClick={handleReturnLobby}
    >
      RETURN_TO_LOBBY();
    </button>
  </div>
)}

{/* Terminal overlay */}
{showTerminal && (
  <div className="terminal-overlayy fixed inset-0 bg-black z-50 flex flex-col items-center justify-center 
                  font-mono text-[#bb86fc] space-y-6 px-4 sm:px-6 text-base xs:text-lg sm:text-xl md:text-2xl">
    
    <p className="text-center break-words w-full sm:w-auto">┌─ SYSTEM TERMINAL ──────────────────────────┐</p>
    <p className="truncate text-center">│ Return to Lobby? [Y/N] │</p>

    <div className="flex flex-row gap-6 mt-4">
      {/* Y button → confirms return to lobby */}
      <button
        className="terminal-btn px-6 py-3 rounded-md text-sm sm:text-base hover:bg-[#bb86fc]/20 transition"
        onClick={handleConfirmReturnToLobby}
      >
        Y
      </button>

      {/* N button → goes back to final big text */}
      <button
        className="terminal-btn px-6 py-3 rounded-md text-sm sm:text-base hover:bg-[#bb86fc]/20 transition"
        onClick={() => {
          setShowTerminal(false);
          setShowFinalText(true); // return to final big text
        }}
      >
        N
      </button>
    </div>
  </div>
)}


    </>
  );
};

export default Footer;
