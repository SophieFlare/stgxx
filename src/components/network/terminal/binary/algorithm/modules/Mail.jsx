import React, { useState } from "react";

const Mail = ({ onClose, onSolved }) => {
  const [sent, setSent] = useState(false);

  const payload = {
    command: "ssh sopo@terminal",
    password: "python80",
  };

  const handleSend = () => {
    setSent(true);
    onSolved?.();
    alert("📡 MAIL TRANSMITTED → MQTT INBOX UPDATED");
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center font-mono">

      <div
        className={`
          w-[460px] border bg-black transition-all duration-300
          ${sent ? "border-green-500 shadow-[0_0_40px_rgba(0,255,120,0.25)]" : "border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.25)]"}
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
          <span>{sent ? "TRANSMITTED ✔" : "READY"}</span>
        </div>

        {/* BODY */}
        <div className="p-5 space-y-4 text-sm">

          <div className="text-xs opacity-60 tracking-widest">
            MESSAGE PAYLOAD
          </div>

          <div
            className={`
              border p-3 transition-all
              ${sent ? "border-green-700 text-green-300 bg-green-950/10" : "border-red-800 text-red-300 bg-red-950/10"}
            `}
          >
            <div>COMMAND: {payload.command}</div>
            <div>PASSWORD: {payload.password}</div>
          </div>

          <div
            className={`text-[11px] transition-all ${sent ? "text-green-400" : "text-red-500 opacity-60 animate-pulse"}`}
          >
            {sent
              ? "✔ transmission successful • packet stored in mqtt inbox"
              : "waiting for transmission handshake..."}
          </div>

        </div>

        {/* ACTIONS */}
        <div className={`border-t p-3 flex gap-3 transition-all ${sent ? "border-green-700" : "border-red-700"}`}>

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
              onClick={onClose}
              className="
                px-4 py-2 border border-green-500 text-green-400
                hover:bg-green-500 hover:text-black
                transition-all
              "
            >
              CLOSE SESSION
            </button>
          )}

        
        </div>

      </div>
    </div>
  );
};

export default Mail;