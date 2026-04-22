import React from "react";

const CtaBtn = ({ label = "BUTTON", onClick }) => {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 mb-[100px] z-50">

      <div className="scale-75 select-none">

        {/* 🔥 BUTTON CORE */}
        <button
          onClick={onClick}
          className="
            relative
            px-8 py-3

            bg-[#111]
            text-[rgb(232,230,227)]

            border border-[rgb(54,59,61)]
            rounded-md

            font-inter
            tracking-widest

            overflow-hidden

            transition-all duration-200
            hover:scale-105
          "
        >

          {/* ✨ SHINY OVERLAY EFFECT */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-120%] hover:translate-x-[120%] transition-transform duration-700" />

          {/* TEXT */}
          <span className="relative z-10">
            {label}
          </span>

        </button>

      </div>

    </div>
  );
};

export default CtaBtn;