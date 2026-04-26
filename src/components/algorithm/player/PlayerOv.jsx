import React, { useState } from "react";

export default function PlayerOv({ onComplete, onClose }) {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("male");
  const [profession, setProfession] = useState("hacker");
  const [pet, setPet] = useState("drone");

  const canStart = name.trim().length > 0;

  const avatarMap = {
    male: "/player/male.jpg",
    female: "/player/femaleeee.png",
  };

  const petMap = {
    drone: "/player/pets/dog.jpg",
    cat: "/player/pets/cat.jpg",
    wolf: "/player/pets/b.jpg",
  };

  const handleStart = () => {
    if (!canStart) return;

    const playerData = {
      name: name.trim(),
      gender,
      profession,
      pet,
    };

    localStorage.setItem("player", JSON.stringify(playerData));

    onComplete?.(playerData);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex bg-black text-white">

      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-[100000] bg-red-600 px-3 py-1 rounded-lg hover:bg-red-500"
      >
        ✕
      </button>

      {/* LEFT SIDE */}
      <div className="w-1/2 h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,_#111,_#000)]">

        <div className="relative text-center">

          <img
            src={avatarMap[gender]}
            alt="character"
            className="w-72 h-72 object-contain drop-shadow-[0_0_25px_red]"
          />

          <img
            src={petMap[pet]}
            alt="pet"
            className="absolute bottom-24 left-[-44px] w-24 h-24 object-contain 
                       drop-shadow-[0_0_15px_white]"
          />

          <h2 className="mt-4 text-2xl text-red-500">
            {name || "YOUR NAME"}
          </h2>

          <p className="text-zinc-400 mt-1">{gender.toUpperCase()}</p>
          <p className="text-zinc-500">{profession.toUpperCase()}</p>
          <p className="text-zinc-600 text-sm mt-1">
            PET: {pet.toUpperCase()}
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 h-full flex items-center justify-center bg-black border-l border-red-600/30">

        {/* ✅ FORM FIX */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleStart();
          }}
          className="w-[380px]"
        >

          <h1 className="text-xl text-red-500 mb-6 text-center">
            CREATE CHARACTER
          </h1>

          {/* NAME */}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            className="w-full px-3 py-2 mb-5 bg-black border border-zinc-700 rounded-lg focus:outline-none focus:border-red-500"
          />

          {/* GENDER */}
          <div className="flex gap-2 mb-5">
            {["male", "female"].map((g) => (
              <button
                type="button"
                key={g}
                onClick={() => setGender(g)}
                className={`flex-1 py-2 rounded-lg border transition ${
                  gender === g
                    ? "bg-red-600 text-black border-red-500"
                    : "bg-black border-zinc-700 hover:border-red-500"
                }`}
              >
                {g.toUpperCase()}
              </button>
            ))}
          </div>

          {/* PROFESSION */}
          <div className="mb-5">
            <p className="text-xs text-zinc-500 mb-2">PROFESSION</p>

            <div className="grid grid-cols-2 gap-2">
              {["hacker", "analyst", "engineer", "explorer"].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setProfession(p)}
                  className={`py-2 rounded-lg border transition text-sm ${
                    profession === p
                      ? "bg-red-600 text-black border-red-500"
                      : "bg-black border-zinc-700 hover:border-red-500"
                  }`}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* PET */}
          <div className="mb-6">
            <p className="text-xs text-zinc-500 mb-2">SELECT PET</p>

            <div className="grid grid-cols-3 gap-2">
              {["drone", "cat", "wolf"].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPet(p)}
                  className={`py-2 rounded-lg border transition text-xs ${
                    pet === p
                      ? "bg-red-600 text-black border-red-500"
                      : "bg-black border-zinc-700 hover:border-red-500"
                  }`}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={!canStart}
            className={`w-full py-2 rounded-lg font-bold transition ${
              canStart
                ? "bg-red-600 hover:bg-red-500 text-black"
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            }`}
          >
            🚀 START MISSION
          </button>

        </form>
      </div>
    </div>
  );
}