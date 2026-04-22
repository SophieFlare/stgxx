import React, { useState } from "react";

const Mail = ({ onClose, onNext }) => {
  const [sent, setSent] = useState(false);

  const payload = {
    command: "ssh sopo@terminal",
    password: "python80",
  };

  const handleSend = () => {
    setSent(true);

    // optional delay for "packet commit feel"
    setTimeout(() => {
      // progression happens AFTER visual feedback
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center font-mono">

      <div
        className={`
          w-[460px] border bg-black transition-all duration-300
          ${
            sent
              ? "border-green-500 shadow-[0_0_60px_rgba(0,255,120,0.35)]"
              : "border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.25)]"
          }
        `}
      >

        {/* HEADER */}
        <div
          className={`
            px-4 py-2 text-xs flex justify-between tracking-widest border-b
            ${sent ? "border-green-700 text-green-400" : "border-red-700 text-red-400"}
          `}
        >
          <span>MQTT://1883 NODE</span>
          <span className={sent ? "animate-pulse" : ""}>
            {sent ? "TRANSMITTING ACTIVE ✔" : "READY"}
          </span>
        </div>

        {/* BODY */}
        <div className="p-5 space-y-4 text-sm">

          <div className="text-xs opacity-60 tracking-widest">
            MESSAGE PAYLOAD
          </div>

          <div
            className={`
              border p-3 transition-all duration-300
              ${
                sent
                  ? "border-green-600 text-green-300 bg-green-950/20 animate-pulse"
                  : "border-red-800 text-red-300 bg-red-950/10"
              }
            `}
          >
            <div>COMMAND: {payload.command}</div>
            <div>PASSWORD: {payload.password}</div>
          </div>

          <div
            className={`text-[11px] transition-all ${
              sent
                ? "text-green-400"
                : "text-red-500 opacity-60 animate-pulse"
            }`}
          >
            {sent
              ? "✔ packet injected • mqtt stream active • inbox synced"
              : "waiting for transmission handshake..."}
          </div>

        </div>

        {/* ACTIONS */}
        <div
          className={`border-t p-3 flex justify-end transition-all ${
            sent ? "border-green-700" : "border-red-700"
          }`}
        >

   
          {/* RIGHT ACTION */}
          {!sent ? (
            <button
              onClick={handleSend}
              className="
                px-4 py-2 border border-red-500
                hover:bg-red-600 hover:text-black
                transition-all
              "
            >
              TRANSMIT
            </button>
          ) : (
            <button
              onClick={onNext}
              className="
                px-4 py-2 border border-green-500 text-green-400
                hover:bg-green-500 hover:text-black
                transition-all animate-pulse
              "
            >
              NETCAT:9000>>
            </button>
          )}

        </div>

      </div>
    </div>
  );
};

export default Mail;