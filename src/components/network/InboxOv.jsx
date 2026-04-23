import React from "react";

const InboxOv = ({ open, onClose, onOpenMqtt }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm font-mono">

      <div className="w-[320px] border border-[#ff0033] bg-black/90 shadow-[0_0_30px_#ff0033] p-4">

        {/* HEADER */}
        <div className="flex justify-between text-xs text-[#ff0033] mb-3">
          <span>INBOX://SYSTEM_ALERT</span>
          <span className="animate-pulse">NEW</span>
        </div>

        {/* MESSAGE */}
        <div className="text-[#ff0033]/80 text-sm space-y-2">
          <p>⚠ Binary Window Session Terminated</p>
          <p>→ Security logs transferred</p>
          <p>→ User session archived</p>
          <p>→ Returning to core system</p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-4 flex gap-2">

        

          {/* OPEN MQTT */}
          <button
            onClick={onOpenMqtt}
            className="flex-1 border border-[#ff0033] text-[#ff0033] text-xs py-1 hover:bg-[#ff0033]/20 transition"
          >
            OPEN MQTT
          </button>

        </div>

        {/* FOOTER */}
        <div className="mt-3 text-[10px] text-[#ff0033]/60 text-center">
          auto system alert
        </div>

      </div>

    </div>
  );
};

export default InboxOv;