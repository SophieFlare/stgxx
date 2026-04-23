import React from "react";

const Skills = () => {
  const skills = [
    { name: "React.js", level: 90 },
    { name: "JavaScript", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "Node.js", level: 75 },
    { name: "Linux / Kali", level: 85 },
    { name: "UI Systems Design", level: 95 },
  ];

  return (
    <div className="w-full h-full font-mono text-[#ff0033]">

      {/* HEADER */}
      <div className="mb-4 border-b border-[#ff0033]/30 pb-2">
        <h1 className="text-white text-sm tracking-widest">
          SYSTEM_DIAGNOSTICS.exe
        </h1>
        <p className="text-xs text-[#ff0033]/60">
          scanning active modules...
        </p>
      </div>

      {/* SKILLS LIST */}
      <div className="space-y-4">

        {skills.map((skill, i) => (
          <div key={i}>

            {/* LABEL */}
            <div className="flex justify-between text-xs mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            {/* BAR */}
            <div className="w-full h-[6px] bg-black border border-[#ff0033]/40">
              <div
                className="h-full bg-[#ff0033] shadow-[0_0_10px_#ff0033]"
                style={{ width: `${skill.level}%` }}
              />
            </div>

          </div>
        ))}

      </div>

      {/* FOOTER STATUS */}
      <div className="mt-5 text-[10px] text-[#ff0033]/50">
        STATUS: STABLE / ALL SYSTEMS OPTIMAL
      </div>

    </div>
  );
};

export default Skills;