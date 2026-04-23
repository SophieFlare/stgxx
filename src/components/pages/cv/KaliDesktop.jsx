import React from "react";
import FolderIcon from "./FolderIcon";

const KaliDesktop = ({ items, onOpen }) => {
  return (
    <div className="absolute left-10 top-20 w-[300px] h-[400px] z-10">

      {items.map((item, i) => (
        <FolderIcon
          key={i}
          item={item}
          onOpen={onOpen}
        />
      ))}

    </div>
  );
};

export default KaliDesktop;