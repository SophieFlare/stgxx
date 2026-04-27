import { useEffect, useRef, useState } from "react";

const chars = "☺Σ×Π#-_¯—→↓↑←0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZ";

const LContent = () => {
  const [typedText, setTypedText] = useState("");
  const [typedParagraph, setTypedParagraph] = useState("");

  const titleRef = useRef(null);
  const paragraphRef = useRef(null);

  const fullText = "HELLO_WORLD";
  const paragraphText = "NETWORKING / PROGRAMMING";

  // typing
  useEffect(() => {
    let i = 0;

    const t = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;

      if (i >= fullText.length) {
        clearInterval(t);

        let p = 0;
        const pInt = setInterval(() => {
          setTypedParagraph(paragraphText.slice(0, p + 1));
          p++;

          if (p >= paragraphText.length) clearInterval(pInt);
        }, 28);
      }
    }, 120);

    return () => clearInterval(t);
  }, []);

  // glitch title
useEffect(() => {
  if (!titleRef.current) return;

  const t = setInterval(() => {
    const arr = typedText.split("");

    for (let i = 0; i < 1; i++) { // 👈 reduced from 3 → 1
      const pos = Math.floor(Math.random() * arr.length);
      if (arr[pos] !== "_") {
        arr[pos] = chars[Math.floor(Math.random() * chars.length)];
      }
    }

    titleRef.current.textContent = arr.join("");
  }, 90); // 👈 slower

  return () => clearInterval(t);
}, [typedText]);
  // glitch paragraph
  useEffect(() => {
    if (!paragraphRef.current) return;

    const t = setInterval(() => {
      const arr = typedParagraph.split("");
      for (let i = 0; i < 2; i++) {
        const pos = Math.floor(Math.random() * arr.length);
        arr[pos] = chars[Math.floor(Math.random() * chars.length)];
      }
      paragraphRef.current.textContent = arr.join("");
    }, 60);

    return () => clearInterval(t);
  }, [typedParagraph]);

  return (
    <>
    
  <h1
  ref={titleRef}
  className="text-8xl font-mono font-bold text-[#ff0033]
  drop-shadow-[0_0_50px_#ff0033]
  drop-shadow-[0_0_25px_#ff0033]
  drop-shadow-[0_0_50px_#ff0033]
  animate-pulse tracking-widest"
>
  {typedText}
</h1>

      <p ref={paragraphRef} className="text-white mt-4">
        {typedParagraph}
      </p>
    </>
  );
};

export default LContent;