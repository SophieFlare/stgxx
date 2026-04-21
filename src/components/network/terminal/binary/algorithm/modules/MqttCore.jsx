import React, { createContext, useContext, useState } from "react";

/* ---------------- SYSTEM BUS ---------------- */

const MqttContext = createContext();

export const useMqtt = () => useContext(MqttContext);

/* ---------------- PROVIDER ---------------- */

export const MqttProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);

  const send = (payload) => {
    const packet = {
      id: Date.now(),
      time: new Date().toISOString(),
      ...payload,
    };

    setMessages((prev) => [packet, ...prev]);
  };

  const clear = () => setMessages([]);

  return (
    <MqttContext.Provider value={{ messages, send, clear }}>
      {children}
    </MqttContext.Provider>
  );
};