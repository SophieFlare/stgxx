import { useEffect, useState } from "react";

const Virus = ({ username, trigger }) => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (!trigger) return;

    const script = [
      "!! SECURITY BREACH DETECTED !!",
      `Unauthorized user: ${username || "unknown"}`,
      "Injecting defense protocol...",
      "Deploying counter-virus...",
      "█ VIRUS.EXE RUNNING █",
      "Cleaning...",
      "System restored.",
    ];

    let i = 0;
    setLines([]);

    const interval = setInterval(() => {
      if (i < script.length) {
        setLines((prev) => [...prev, script[i]]);
        i++;
      } else clearInterval(interval);
    }, 120);

    return () => clearInterval(interval);
  }, [trigger, username]);

  return (
    <div className="w-full bg-black/80 border border-[#ff0033] p-4 rounded shadow-[0_0_20px_#ff0033] font-mono text-[#ff0033] text-sm">
      {lines.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
};

export default Virus;