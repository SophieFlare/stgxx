import React, { useState } from "react";

const Terminal = ({ gameData, onClose }) => {
  const [step, setStep] = useState("command");
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);

  const handleSubmit = () => {
    if (step === "command") {
      if (input === gameData.command) {
        setLog((l) => [...l, "> " + input, "PASSWORD:"]);
        setStep("password");
      } else {
        setLog((l) => [...l, "> " + input, "ACCESS DENIED"]);
      }
    }

    if (step === "password") {
      if (input === gameData.password) {
        setLog((l) => [...l, "AUTH SUCCESS ✔"]);
      } else {
        setLog((l) => [...l, "WRONG PASSWORD"]);
      }
    }

    setInput("");
  };

  return (
    <div className="fixed inset-0 bg-black text-red-500 font-mono p-6 z-[9999]">

      <div className="mb-4">
        CONNECTED TO SOPO TERMINAL
      </div>

      <div className="h-[300px] overflow-y-auto border border-red-800 p-2 mb-4">
        {log.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full bg-black border border-red-600 p-2 outline-none"
        placeholder="ENTER COMMAND..."
      />

      <button
        onClick={handleSubmit}
        className="mt-2 border border-red-500 px-3 py-1"
      >
        EXECUTE
      </button>

    </div>
  );
};

export default Terminal;