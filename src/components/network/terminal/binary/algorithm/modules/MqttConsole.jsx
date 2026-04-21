import React from "react";
import { useMqtt } from "./MqttCore";

const MqttConsole = () => {
  const { messages } = useMqtt();

  return (
    <div className="fixed bottom-4 right-4 w-[320px] h-[260px] bg-black border border-red-600 text-red-400 font-mono text-[10px] overflow-hidden z-50">

      <div className="p-2 border-b border-red-700 text-xs tracking-widest">
        SYSTEM TRANSMISSION CORE
      </div>

      <div className="p-2 overflow-y-auto h-full space-y-2">
        {messages.map((m) => (
          <div key={m.id} className="border border-red-900 p-2 opacity-80">
            <div className="text-red-300">{m.type}</div>
            <div className="text-red-500 break-all">{m.data}</div>
            <div className="text-[8px] opacity-50">{m.time}</div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default MqttConsole;