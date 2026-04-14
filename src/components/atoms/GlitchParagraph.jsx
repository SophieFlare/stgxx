import { useEffect, useRef } from "react";

// Characters to randomly replace
const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()-_=+";

const GlitchParagraph = ({ children, className = "" }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const original = el.innerText;

    const interval = setInterval(() => {
      const textArray = original.split("");

      // Randomly replace 1-2 characters at a time
      const glitchCount = Math.floor(Math.random() * 2) + 1;

      for (let i = 0; i < glitchCount; i++) {
        const randIndex = Math.floor(Math.random() * chars.length);
        const charPos = Math.floor(Math.random() * textArray.length);
        if (textArray[charPos] !== " ") {
          textArray[charPos] = chars[randIndex];
        }
      }

      el.innerText = textArray.join("");

      // Revert back to original text slowly (after 200ms)
      setTimeout(() => {
        el.innerText = original;
      }, 200);
    }, 1000); // Slow interval: every 1 second

    return () => clearInterval(interval);
  }, []);

  return (
    <p ref={textRef} className={className}>
      {children}
    </p>
  );
};

export default GlitchParagraph;
