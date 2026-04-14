import React from "react";

const SectionFrame = ({ inset = "0rem" }) => {
  const frameStyle = {
    position: "absolute",
    inset,
    pointerEvents: "none",
    zIndex: 1,

    /* DARK BASE */
    border: "2px solid rgba(255, 0, 51, 0.35)",

    /* RED CYBER METAL PANEL */
    background: `
      linear-gradient(
        135deg,
        rgba(255, 0, 0, 0.06),
        rgba(255, 0, 51, 0.04) 35%,
        rgba(0, 0, 0, 0.15) 60%,
        rgba(255, 0, 0, 0.03)
      )
    `,

    /* RED GLOW DEPTH */
    boxShadow: `
      inset 0 0 0 1px rgba(255, 0, 51, 0.08),
      inset 0 0 18px rgba(255, 0, 51, 0.25),
      inset 0 0 45px rgba(255, 0, 51, 0.12),
      0 0 35px rgba(255, 0, 51, 0.18)
    `,
  };

  /* 🔴 RED CORNERS */
  const cornerBase = {
    position: "absolute",
    width: "2rem",
    height: "2rem",
    border: "2.5px solid rgba(255, 0, 51, 0.8)",
    filter: "drop-shadow(0 0 8px rgba(255, 0, 51, 0.9))",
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