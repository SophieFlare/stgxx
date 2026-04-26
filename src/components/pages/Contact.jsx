import React from "react";
import Navbar from "../layouts/Navbar";
import CForm from "./CForm";
import CSH from "./CSH";
import Ftr from "../layouts/Ftr";
import StarsBgContact from "../atoms/StarsBgContact"
const Contact = ({ setMpt }) => {
  return (
    <>
   
     <Navbar setMpt={setMpt} />

      {/* FULL SCREEN WRAPPER */}
      <div className="relative w-full min-h-screen pt-24 overflow-hidden flex items-center justify-center bg-terminal">
 <div className="">
      <StarsBgContact/>
        {/* BACKGROUND VISUAL (CSH) */}
        <div className="absolute inset-0 z-0">
          <CSH />
        </div>

        {/* CENTER FORM */}
        <div className="relative z-10">
          <CForm />
        </div>
 </div>
      </div>
      <Ftr/>
    </>
  );
};

export default Contact;