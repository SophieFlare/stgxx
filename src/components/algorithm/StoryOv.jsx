import { useState } from "react";
import SoposFBtn from "./SoposFBtn"
import SoposFTerm from "./SoposFTerm";
import PlayerBtn from "./player/PlayerBtn"
import PlayerOv from "./player/PlayerOv"
import { useNavigate } from "react-router-dom";
const story = [
  {
    text: "Welcome... You found my virtual world!",
  },
    {
    text: " This project demonstrates network systems & interactive UI logic★",
  },


    {
    text: "start with exploring btns",
  },
];

export default function StoryOv({ onClose }) {
const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
const [sopoOpen, setSopoOpen] = useState(false);
const [playerOpen, setPlayerOpen] = useState(false);

  const current = story[step];

  const next = () => {
    if (current.task) {
      if (input !== current.task.answer) {
        alert("Wrong answer");
        return;
      }
      setInput("");
    }
    setStep((s) => Math.min(s + 1, story.length - 1));
  };

  const prev = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  // swipe logic
  let startX = 0;

  const handleStart = (e) => {
    startX = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleEnd = (e) => {
    const endX = e.changedTouches
      ? e.changedTouches[0].clientX
      : e.clientX;

    if (endX - startX > 50) prev();
    if (startX - endX > 50) next();
  };

  return (
    <div
      className="fixed inset-0 bg-black flex items-center justify-center z-[1000]  left-10"
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
    >
      {/* 👤 Character */}
      <div className="absolute left-[12%] top-[22%]">
        <img
          src="/player/sc_mask.png"
          alt="me"
          className="w-80 "
        />
      </div>

      {/* 💬 Story Box */}
      <div className="bg-black text-white p-6  w-[420px]  h-[200px] text-center shadow-2xl border border-[#ff0033]">
        <p className="text-lg leading-relaxed">{current.text}</p>

        {current.task && (
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type answer..."
            className="mt-4 w-full px-3 py-2 rounded-lg bg-black border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        )}

        {/* ⬅️➡️ Navigation */}
        <div className="mt-5 flex justify-between">
          <button
            onClick={prev}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700  transition"
          >
            {"<"}
          </button>
          <button
            onClick={next}
            className="px-4 py-2 bg-red-600 hover:bg-red-500  transition"
          >
            {">"}
          </button>
        </div>
      </div>
<PlayerBtn onClick={() => setPlayerOpen(true)} />
<PlayerOv
  open={playerOpen}
  setOpen={setPlayerOpen}
onComplete={() => navigate("/algmap")}
/>


  <SoposFBtn setOpen={setSopoOpen} />
<SoposFTerm open={sopoOpen} setOpen={setSopoOpen} />    </div>
  );
}