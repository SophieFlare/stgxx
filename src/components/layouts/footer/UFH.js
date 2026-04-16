import { useState } from "react";

export const ufh = () => {
  const [flash, setFlash] = useState(false);
  const [clickFlash, setClickFlash] = useState(false);
  const [messages, setMessages] = useState([]);
  const [showFinalText, setShowFinalText] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);

  const hackerLines = [
    "⚠ MALWARE INSTALLED",
    "⚠ SYSTEM BREACH DETECTED",
    "⚠ YOU GOT HACKED",
    "⚠ THANK YOU FOR VISITING",
  ];

  const handleClick = () => {
    setClickFlash(true);
    setMessages([]);
    setShowFinalText(false);
    setShowTerminal(false);

    setTimeout(() => setClickFlash(false), 400);

    let i = 0;
    const interval = setInterval(() => {
      setMessages((prev) => [...prev, hackerLines[i]]);
      i++;

      if (i >= hackerLines.length) {
        clearInterval(interval);
        setTimeout(() => setShowFinalText(true), 600);
      }
    }, 500);
  };

  const handleReturnLobby = () => {
    setMessages([]);
    setShowFinalText(false);
    setShowTerminal(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmReturnToLobby = () => {
    setShowTerminal(false);

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);
  };

  return {
    flash,
    setFlash,
    clickFlash,
    messages,
    showFinalText,
    showTerminal,
    handleClick,
    handleReturnLobby,
    handleConfirmReturnToLobby,
  };
};