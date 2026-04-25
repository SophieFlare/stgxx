import React from "react";
import GlitchText from "../atoms/GlitchText";
import { ufh } from "./footer/UFH";
import HackerScreen from "./footer/HackerScreen";
import FinalScreen from "./footer/FinalScreen";
import TerminalOverlay from "./footer/TerminalOverlay";

const Footer = () => {
  const {
    flash,
    clickFlash,
    messages,
    showFinalText,
    showTerminal,
    handleClick,
    handleReturnLobby,
    handleConfirmReturnToLobby,
    setFlash,
  } = ufh();

  return (
    <>
      {/* FOOTER */}
   <footer className="relative z-10 w-full bg-[#0a0000] border-t border-[#ff003344] shadow-[0_0_12px_#ff003355] py-6 flex justify-center backdrop-blur-md">

  <div
    className={`cursor-pointer transition-all duration-100 ${flash ? "animate-pulse" : ""}`}
    onMouseEnter={() => setFlash(true)}
    onMouseLeave={() => setFlash(false)}
    onClick={handleClick}
  >
    <GlitchText className="text-[#ff0033] font-mono text-3xl whitespace-nowrap chaos-hover">
      → Let's_Wo___rk_tgtr!()
    </GlitchText>
  </div>

</footer>

      {/* OVERLAYS */}
      <HackerScreen clickFlash={clickFlash} messages={messages} />

      <FinalScreen
        show={showFinalText}
        onReturn={handleReturnLobby}
      />

      <TerminalOverlay
        show={showTerminal}
        onYes={handleConfirmReturnToLobby}
        onNo={handleReturnLobby}
      />
    </>
  );
};

export default Footer;