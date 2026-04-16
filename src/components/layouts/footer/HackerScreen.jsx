import React from "react";

const HackerScreen = ({ clickFlash, messages }) => {
  if (!clickFlash && messages.length === 0) return null;

  return (
    <>
      {/* EMERGENCY FLASH */}
      {clickFlash && (
        <div className="fixed inset-0 bg-red-600/90 z-50 flex items-center justify-center">
          <div className="text-black text-6xl font-mono">
            SYSTEM ALERT
          </div>
        </div>
      )}

      {/* IT SUPPORT MESSAGE SCREEN */}
      {messages.length > 0 && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/95">

          <div className="bg-[#0a0010] border border-red-500 p-8 w-[90%] max-w-3xl font-mono">

            {/* HEADER */}
            <div className="text-red-400 text-2xl mb-4 tracking-widest">
              IT_SUPPORT_LOG
            </div>

            {/* SYSTEM STATUS */}
            <div className="text-red-500 text-sm space-y-2 mb-6">
              <div>STATUS: ACTIVE INCIDENT DETECTED</div>
              <div>MODE: DIAGNOSTIC / SUPPORT ENGINE</div>
              <div>PRIORITY: HIGH</div>
              <div>RESOLUTION: IN PROGRESS</div>
            </div>

            {/* MESSAGES */}
            <div className="text-red-300 text-sm space-y-2 border-t border-red-500/30 pt-4">
              {messages.map((msg, i) => (
                <p key={i}>
                  <span className="text-red-500">[LOG {i + 1}]</span> {msg}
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