import React from "react";

const Mail = ({ onClose, onSolved }) => {
  const payload = {
    command: "ssh sopo@terminal",
    password: "python80",
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black text-red-500 font-mono flex items-center justify-center">

      <div className="border border-red-600 p-6 w-[420px]">

        <div className="text-xs opacity-60 mb-2">
          MQTT NODE :1883 (SIMULATION)
        </div>

        <div className="text-sm mb-4">
          ACCESS PAYLOAD READY
        </div>

        <div className="border border-red-800 p-3 mb-4">
          <div>COMMAND: {payload.command}</div>
          <div>PASSWORD: {payload.password}</div>
        </div>

        <button
          onClick={() => onSolved?.()}
          className="border border-red-500 px-4 py-2 hover:bg-red-600 hover:text-black"
        >
          CONTINUE
        </button>

        <button
          onClick={onClose}
          className="ml-3 border border-red-800 px-4 py-2"
        >
          CLOSE
        </button>

      </div>
    </div>
  );
};

export default Mail;