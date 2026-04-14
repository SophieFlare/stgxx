import React from "react";

const GlitchText = ({ children, className = "" }) => {
  return (
    <span className={`inline-block ${className}`}>
      {children}
    </span>
  );
};

export default GlitchText;