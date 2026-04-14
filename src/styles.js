const styles = {
  paddingX: "",
  paddingY: "",
  padding: "sm:px-16 sm:py-16",

  heroHeadText:
    "font-black text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2",

  heroSubText:
    "text-[#ff0033] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px]",

  sectionHeadX:
    "text-white uppercase text-center font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]",

  sectionSubText:
    "sm:text-[18px] text-[14px] text-[#ff0033] uppercase tracking-wider font-white",

  cardsHeadText:
    "mt-3 text-[#ff0033] text-[16px] sm:text-[17px] leading-[28px] font-mono text-center uppercase",

  perspective3D: {
    transformStyle: "preserve-3d",
    perspective: "800px",
    textAlign: "center",
    marginBottom: "50px",
  },

  sectionHeadText:
    "text-white uppercase text-center font-black " +
    "lg:text-[60px] md:text-[50px] sm:text-[40px] xs:text-[30px] text-[30px] " +
    "mb-12 transform-style-preserve-3d perspective-800 glow-heading whitespace-nowrap overflow-hidden",
};

const glitchPresets = {
  hero: {
    trigger: "mount",
    loop: true,
    intensity: 10,
    speed: 35,
    cycles: 999999,
    pause: 0,
  },

  sectionHead: {
    trigger: "hover",
    intensity: 16,
    speed: 40,
    cycles: 15,
    pause: 11,
  },

  sectionSub: {
    trigger: "hover",
    intensity: 3,
    speed: 60,
    cycles: 3,
    pause: 1500,
  },

  subtle: {
    trigger: "hover",
    intensity: 2,
    speed: 80,
    cycles: 2,
    pause: 2000,
  },

  terminal: {
    trigger: "hover",
    intensity: 2,
    speed: 80,
    cycles: 2,
    pause: 2000,
  },
};

const terminalBorders = {
  card: {
    position: "relative",
    background: "#000",
    border: "1px solid #ff0033",
    padding: "1.5rem",
    borderRadius: "0px",
    overflow: "hidden",
  },

  corners: {
    position: "absolute",
    width: "0.5rem",
    height: "0.5rem",
    border: "1px solid #ff0033",
  },

  cornerPositions: {
    topLeft: { top: "-0.5rem", left: "-0.5rem" },
    topRight: { top: "-0.5rem", right: "-0.5rem" },
    bottomLeft: { bottom: "-0.5rem", left: "-0.5rem" },
    bottomRight: { bottom: "-0.5rem", right: "-0.5rem" },
  },

  cornerExtensions: {
    before: { width: "calc(1rem - 1px)", height: "2rem" },
    after: { width: "2rem", height: "calc(1rem - 1px)" },
  },
};

export { styles, glitchPresets, terminalBorders };