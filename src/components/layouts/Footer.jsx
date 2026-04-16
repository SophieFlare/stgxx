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
      <footer className="relative z-10 w-full bg-[#0a0000] border-t  bg-[#0a0000]/40 backdrop-blur-md border-b border-[#ff003344] shadow-[0_0_12px_#ff003355] py-6 flex justify-center">

        <div
          className={`cursor-pointer ${flash ? "flash" : ""}`}
          onMouseEnter={() => setFlash(true)}
          onMouseLeave={() => setFlash(false)}
          onClick={handleClick}
        >
          <GlitchText className="text-[#fd0238] font-mono text-3xl whitespace-nowrap">
            → Let's_Work_tgtr!()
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