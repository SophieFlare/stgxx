import React from "react";

const HackerScreen = ({ clickFlash, messages }) => {
  if (!clickFlash && messages.length === 0) return null;

  return (
    <>
      {/* FLASH ALERT */}
      {clickFlash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* strobe layers */}
          <div className="absolute inset-0 bg-[#ff0033] opacity-80 animate-ping" />
          <div className="absolute inset-0 bg-black opacity-30" />

          <div className="relative text-white text-5xl font-mono tracking-widest animate-bounce">
            SYSTEM ALERT
          </div>

        </div>
      )}

      {/* SUPPORT LOG SCREEN */}
      {messages.length > 0 && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/95">

          <div className="bg-[#0a0010] border border-[#ff0033] p-8 w-[90%] max-w-3xl font-mono">

            {/* HEADER */}
            <div className="text-[#ff0033] text-2xl mb-4 tracking-widest">
              IT_SUPPORT_LOG
            </div>

            {/* SYSTEM STATUS */}
            <div className="text-[#ff0033] text-sm space-y-2 mb-6 opacity-90">
              <div>STATUS: ACTIVE INCIDENT DETECTED</div>
              <div>MODE: DIAGNOSTIC / SUPPORT ENGINE</div>
              <div>PRIORITY: HIGH</div>
              <div>RESOLUTION: IN PROGRESS</div>
            </div>

            {/* MESSAGES */}
            <div className="text-[#ff0033] text-sm space-y-2 border-t border-[#ff0033]/30 pt-4">
              {messages.map((msg, i) => (
                <p key={i}>
                  <span className="text-white">[LOG {i + 1}]</span> {msg}
                </p>
              ))}
            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default HackerScreen;