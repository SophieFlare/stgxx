import { useState } from "react";

const Scanner = () => {
  const [active, setActive] = useState(false);

  return (
    <>
      {/* FULL SCREEN SCAN (RED) */}
      {active && (
        <div className="full-screen-scan bg-[#ff0033]"></div>
      )}
      {active && (
        <div className="full-screen-scan-horizontal bg-[#ff0033]"></div>
      )}

      {/* SCANNER UI */}
      <div
        className="device-scanner mt-[15%] border-[#ff0033] shadow-[0_0_20px_#ff0033]"
        onClick={() => setActive(!active)}
      >
        <div className="radar border-[#ff0033]"></div>
        <p className="device-label font-mono text-[#ff0033]">
          DEVICE SCANNER
        </p>
      </div>
    </>
  );
};

export default Scanner;