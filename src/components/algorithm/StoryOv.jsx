import { useState } from "react";

const story = [
  {
    text: "Welcome... You found my world.",
  },
  {
    text: "To enter, solve this: Reverse 'hello'",
    task: { answer: "olleh" },
  },
  {
    text: "Good. You may proceed.",
  },
];

export default function StoryOv() {
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");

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
      className="fixed inset-0 bg-black/80 flex items-center justify-center"
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
    >
      {/* 👤 Character */}
      <div className="absolute left-10 bottom-10">
        <img
          src="/assets/scarlet.jpg"
          alt="me"
          className="w-32 rounded-xl shadow-lg"
        />
      </div>

      {/* 💬 Story Box */}
      <div className="bg-zinc-900 text-white p-6 rounded-2xl w-[420px] text-center shadow-2xl border border-zinc-700">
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
        <div className="mt-5 flex justify-center gap-6">
          <button
            onClick={prev}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition"
          >
            {"<"}
          </button>
          <button
            onClick={next}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg transition"
          >
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}