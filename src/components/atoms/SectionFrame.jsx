import React from "react";

const SectionFrame = ({ inset = "0rem" }) => {
  const frameStyle = {
    position: "absolute",
    inset,
    pointerEvents: "none",
    zIndex: 1,

    /* STRUCTURAL FRAME (never disappears) */
    border: "2px solid rgba(187, 134, 252, 0.35)",

    /* CHROMIC METAL PANEL */
    background: `
      linear-gradient(
        135deg,
        rgba(255,255,255,0.06),
        rgba(187,134,252,0.04) 35%,
        rgba(0,0,0,0.05) 60%,
        rgba(116,246,255,0.03)
      )
    `,

    /* METAL DEPTH + GLOW */
    boxShadow: `
      inset 0 0 0 1px rgba(255,255,255,0.06),
      inset 0 0 18px rgba(187,134,252,0.18),
      inset 0 0 45px rgba(116,246,255,0.06),
      0 0 35px rgba(187,134,252,0.12)
    `,
  };

  /* 🔒 CORNERS — UNCHANGED */
  const cornerBase = {
    position: "absolute",
    width: "2rem",
    height: "2rem",
    border: "2.5px solid hsl(269, 57%, 70%)",
    filter: "drop-shadow(0 0 6px rgba(187, 134, 252, 0.6))",
  };

  return (
    <div style={frameStyle} aria-hidden>
      {/* Top Left */}
      <span
        style={{
          ...cornerBase,
          top: "-2px",
          left: "-2px",
          borderRight: "none",
          borderBottom: "none",
        }}
      />

      {/* Top Right */}
      <span
        style={{
          ...cornerBase,
          top: "-2px",
          right: "-2px",
          borderLeft: "none",
          borderBottom: "none",
        }}
      />

      {/* Bottom Left */}
      <span
        style={{
          ...cornerBase,
          bottom: "-2px",
          left: "-2px",
          borderRight: "none",
          borderTop: "none",
        }}
      />

      {/* Bottom Right */}
      <span
        style={{
          ...cornerBase,
          bottom: "-2px",
          right: "-2px",
          borderLeft: "none",
          borderTop: "none",
        }}
      />
    </div>
  );
};

export default SectionFrame;
