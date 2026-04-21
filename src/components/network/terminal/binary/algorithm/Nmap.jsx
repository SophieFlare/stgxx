import React, { useState } from "react";
import AlgorithmBtn from "./AlgorithmBtn";
import AlgorithmRm from "./AlgorithmRm";

const Nmap = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AlgorithmBtn onOpen={() => setOpen(true)} />

      {open && (
        <AlgorithmRm onClose={() => setOpen(false)} />
      )}
    </>
  );
};

export default Nmap;