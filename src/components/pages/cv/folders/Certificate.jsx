import React from "react";

const Certificate = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9999]">

      {/* WINDOW */}
      <div className="w-[700px] bg-black border border-[#ff0033] shadow-[0_0_30px_#ff0033] relative font-mono">

        {/* TOP BAR */}
        <div className="flex justify-between items-center px-3 py-2 border-b border-[#ff0033]/30 bg-black">
          <span className="text-[#ff0033] text-sm">CERTIFICATES.exe</span>

          <button
            onClick={onClose}
            className="text-[#ff0033] hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-4">

          {/* IMAGE VIEWER */}
          <div className="border border-[#ff0033]/40 p-2 bg-black">
            <img
              src="/assets/fcc_certificate.jpg"   // put your image in public/assets/
              alt="certificate"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* LABEL */}
          <p className="text-xs text-[#ff0033]/60 mt-3 text-center">
            VERIFIED DIGITAL CERTIFICATE ARCHIVE
          </p>

        </div>

      </div>
    </div>
  );
};

export default Certificate;