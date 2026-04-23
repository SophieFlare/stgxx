import React from "react";
import GlitchText from "../../atoms/GlitchText";

const FinalScreen = ({ show, onReturn }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center font-mono text-[#ff0033]">

      {/* TITLE */}
      <GlitchText className="text-[#ff0033] text-6xl mb-8">
        netcat()
      </GlitchText>

      {/* TERMINAL */}
      <div className="border border-[#ff0033] p-6 w-[90%] max-w-md bg-black/90 shadow-[0_0_40px_rgba(255,0,51,0.4)]">

        <p className="mb-4 text-sm text-white opacity-70">
          root@system:~#
        </p>

        <div className="flex flex-col gap-3 text-sm text-[#ff0033]">

          <a
            href="/it/itsupport"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; it_support()
          </a>

          <a
            href="/pages/cv"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; load_cv()
          </a>

          <a
            href="/pages/projectss"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; Projects()
          </a>

          <a
            href="/pages/contact"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; open_contact()
          </a>

        </div>

        {/* divider */}
        <div className="border-t border-[#ff0033] my-4 opacity-40"></div>

        {/* RETURN */}
        <button
          className="text-white hover:text-[#ff0033] transition"
          onClick={onReturn}
        >
          &gt; return_to_lobby()
        </button>

      </div>

    </div>
  );
};

export default FinalScreen;