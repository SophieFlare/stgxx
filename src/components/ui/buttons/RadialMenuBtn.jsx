import { useState, useEffect } from "react";
import MPT from "../devices/MPT";
import GameOverlay from "../devices/GameOverlay";

const BASE_Z = 1000;

const RadialMenuBtn = () => {
  const [open, setOpen] = useState(false);
  const [windows, setWindows] = useState([]);

  const openWindow = (id, Component, alwaysOnTop = false) => {
    setWindows((prev) => {
      const filtered = prev.filter((w) => w.id !== id);
      const topZ = alwaysOnTop ? 900000 : BASE_Z + filtered.length * 10;

      return [
        ...filtered,
        { id, Component, zIndex: topZ, minimized: false, alwaysOnTop },
      ];
    });

    setOpen(false);
  };

  const closeWindow = (id) =>
    setWindows((prev) => prev.filter((w) => w.id !== id));

  const bringToFront = (id) => {
    setWindows((prev) => {
      const win = prev.find((w) => w.id === id);
      if (!win || win.alwaysOnTop) return prev;

      const others = prev.filter((w) => w.id !== id);
      const maxZ = Math.max(...others.map((w) => w.zIndex), BASE_Z);

      return [...others, { ...win, zIndex: maxZ + 10 }];
    });
  };

  const minimizeWindow = (id) =>
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );

  const restoreWindow = (id) => {
    bringToFront(id);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: false } : w))
    );
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        const top = [...windows]
          .filter((w) => !w.alwaysOnTop)
          .sort((a, b) => b.zIndex - a.zIndex)[0];

        if (top) closeWindow(top.id);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [windows]);

  const items = [
    {
      iconClass: "fa-solid fa-gamepad",
      label: "Games",
      onClick: () => openWindow("game", GameOverlay),
    },
 
    {
      iconClass: "fa-solid fa-music",
      label: "Music",
      onClick: () => openWindow("mpt", MPT, true),
    },
    
  ];

  return (
    <>
      {/* RADIAL MENU */}
      <div className="relative w-12 h-12">
        {items.map((item, i) => {
          const spacing = 60;
          const x = 0;
          const y = open ? (i + 1) * spacing : 0;

          return (
            <button
              key={i}
              onClick={item.onClick}
              className="group absolute w-11 h-11 rounded-full 
                         bg-gradient-to-tr from-red-900 via-red-700 to-red-500
                         text-white border border-red-500 shadow-lg
                         flex items-center justify-center
                         transition-all duration-300
                         hover:scale-110 hover:shadow-[0_0_25px_rgba(255,0,0,0.9)]"
              style={{
                transform: `translate(${x}px, ${y}px) scale(${open ? 1 : 0})`,
              }}
            >
              <i className={`${item.iconClass}`} />

              {/* LABEL */}
              <span className="absolute right-full mr-3 opacity-0 group-hover:opacity-100 transition text-xs 
                               bg-red-950 text-white px-2 py-1 border border-red-700 rounded">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* MAIN BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="w-12 h-12 rounded-full 
                     bg-gradient-to-br from-red-900 via-red-600
                     border border-red-800
                     shadow-[0_0_25px_rgba(255,0,0,0.6)]
                     text-white flex items-center justify-center 
                     hover:scale-110 hover:shadow-[0_0_35px_rgba(255,0,0,0.9)]
                     transition-all duration-300"
        >
          <i className="fa-solid fa-bars" />
        </button>
      </div>

      {/* WINDOWS */}
      {windows.map(({ id, Component, zIndex, minimized }) =>
        minimized ? null : (
          <div
            key={id}
            className="fixed inset-0 transition-all duration-300"
            style={{ zIndex }}
            onMouseDown={() => bringToFront(id)}
          >
            <div style={{ pointerEvents: "auto" }}>
              <Component
                open
                onClose={() => closeWindow(id)}
                onMinimize={() => minimizeWindow(id)}
              />
            </div>
          </div>
        )
      )}

      {/* TASK SWITCHER */}
      <div className="fixed left-4 bottom-4 flex gap-2 z-[9999998]">
        {windows.filter((w) => w.minimized).map((w) => (
          <button
            key={w.id}
            onClick={() => restoreWindow(w.id)}
            className="px-3 py-1 bg-red-950 border border-red-700 text-white text-xs"
          >
            {w.id}
          </button>
        ))}
      </div>
    </>
  );
};

export default RadialMenuBtn;