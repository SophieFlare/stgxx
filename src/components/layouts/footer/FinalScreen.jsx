import React from "react";
import GlitchText from "../../atoms/GlitchText";

const FinalScreen = ({ show, onReturn }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center font-mono text-red-400">

      {/* TITLE */}
      <GlitchText className="text-[#ff004c] text-6xl mb-8">
        netcat()
      </GlitchText>

      {/* TERMINAL NAV */}
      <div className="border border-red-500 p-6 w-[90%] max-w-md bg-black/80 shadow-[0_0_20px_#ff0000]">

        <p className="mb-4 text-sm text-white opacity-70">
          root@system:~#
        </p>

        <div className="flex flex-col gap-3 text-sm">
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
            href="https://github.com/"
            target="_blank"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; cccc()
          </a>
          <a
            href="/pages/contact"
            className="hover:text-white hover:translate-x-1 transition"
          >
            &gt; open_contact()
          </a>

       

     

     

        </div>

        {/* divider */}
        <div className="border-t border-red-500 my-4 opacity-30"></div>

        {/* RETURN */}
        <button
          className="text-white hover:text-red-400 transition"
          onClick={onReturn}
        >
          &gt; return_to_lobby()
        </button>

      </div>

    </div>
  );
};

export default FinalScreen;