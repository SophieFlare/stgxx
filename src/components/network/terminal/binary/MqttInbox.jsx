import React from "react";

const MqttInbox = ({ mailBox, alert, onOpen, onClearAlert }) => {
  return (
    <>
      {/* 🔴 BUTTON */}
      <button
        onClick={() => {
          onClearAlert?.();
          onOpen?.();
        }}
        className={`
          fixed top-4 right-4 z-[9999]
          px-3 py-1 border border-red-500 text-red-400
          transition-all duration-300
          ${alert ? "animate-pulse shadow-[0_0_25px_red]" : ""}
        `}
      >
        MQTT INBOX ({mailBox.length})
      </button>

      {/* 📡 MINI FEED */}
      <div className="fixed bottom-4 right-4 w-[320px] bg-black border border-red-600 p-3 text-xs text-red-400">
        <div className="mb-2 opacity-70">SYSTEM MAILBOX</div>

        {mailBox.length === 0 ? (
          <div className="opacity-50">NO TRANSMISSIONS</div>
        ) : (
          mailBox.map((mail) => (
            <div key={mail.id || Math.random()} className="border-b border-red-900 py-1">
              <div>FROM: {mail.from}</div>
              <div>CMD: {mail.command}</div>
              <div>PASS: {mail.password}</div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default MqttInbox;