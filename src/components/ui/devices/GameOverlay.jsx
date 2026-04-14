import React from "react";
import Game from "./Game";

const GameOverlay = ({ open, onClose, showButton = true }) => {
  return (
    <>


      {/* Fullscreen overlay */}
      {open && (
        <div className="game-fullscreen fixed inset-0 w-full h-full bg-[rgb(13_0_26)] flex justify-center items-center z-[10000] overflow-hidden">
          <button
            className="close-btn fixed top-5 right-5 text-2xl text-[#ff66ff] border-2 border-[#bb86fc] px-3 py-1 rounded cursor-pointer hover:bg-[#bb86fc33] z-[10001]"
            onClick={onClose}
          >
            ✖
          </button>

          <div className="game-container w-full h-full">
            <Game />
          </div>
        </div>
      )}
    </>
  );
};

export default GameOverlay;
