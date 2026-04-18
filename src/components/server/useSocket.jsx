import { useEffect, useState } from "react";

export const useSocket = () => {
  const [messages, setMessages] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8765");

    ws.onopen = () => {
      setMessages((prev) => [...prev, "[CONNECTED TO SERVER]"]);
    };

    ws.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    setSocket(ws);

    return () => ws.close();
  }, []);

  const sendMessage = (msg) => {
    if (socket) socket.send(msg);
  };

  return { messages, sendMessage };
};