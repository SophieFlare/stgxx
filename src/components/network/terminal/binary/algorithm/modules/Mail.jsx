import React, { useState } from "react";

const Mail = ({ onClose, onSolved }) => {
  const [sent, setSent] = useState(false);

  const payload = {
    command: "ssh sopo@terminal",
    password: "python80",
  };

  const handleSend = () => {
    setSent(true);

    onSolved?.({
      from: "mail-node",
      command: payload.command,
      password: payload.password,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-red-500 font-mono flex items-center justify-center">
      <div className="w-[520px] border border-red-600 bg-black">

        <div className="border-b border-red-700 px-4 py-2 text-xs">
          MQTT CLIENT :1883
        </div>

        <div className="p-4 space-y-4 text-sm">

          <div>
            <div className="opacity-60 text-xs">COMMAND</div>
            <div className="text-red-300">{payload.command}</div>
          </div>

          <div>
            <div className="opacity-60 text-xs">PASSWORD</div>
            <div className="text-red-300">{payload.password}</div>
          </div>

          <div className="text-xs opacity-60">
            {sent ? "TRANSMITTED ✔" : "READY TO SEND"}
          </div>

        </div>

        <div className="border-t border-red-700 p-3 flex gap-3">

          {!sent ? (
            <button
              onClick={handleSend}
              className="border border-red-500 px-3 py-1 hover:bg-red-600 hover:text-black"
            >
              TRANSMIT TO SYSTEM
            </button>
          ) : (
            <button
              onClick={onClose}
              className="border border-green-500 text-green-400 px-3 py-1"
            >
              CLOSE
            </button>
          )}

          <button onClick={onClose}>
            ABORT
          </button>

        </div>
      </div>
    </div>
  );
};

export default Mail;