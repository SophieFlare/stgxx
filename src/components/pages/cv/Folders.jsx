import React from 'react'

const Folders = ({ item, onOpen }) => {
  return (
    <div
      onClick={() => onOpen(item.id)}
      className="absolute flex flex-col items-center cursor-pointer group"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
      }}
    >
      <div className="text-4xl group-hover:scale-125 transition">
        {item.icon}
      </div>

      <div className="text-white text-xs mt-1 opacity-70 group-hover:opacity-100">
        {item.label}
      </div>
    </div>
  );
};

export default Folders