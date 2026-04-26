import { useEffect, useState } from "react";
import { useAudio } from "./ui/devices/audio/AudiotContext";
import { on } from "./network/terminal/eventBus";

import LContent from "./load/LContent";
import StartSection from "./load/StartSection";
import Warning from "./load/Warning";
import StoryOv from "./algorithm/StoryOv";


const LoadingCore = ({ onFinish }) => {
  const { startMusic } = useAudio();

  const [startUnlocked, setStartUnlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
const [storyOpen, setStoryOpen] = useState(false);
  // unlock listener
  useEffect(() => {
    const unsubscribe = on("CONNECT_SOPO", () => {
      setStartUnlocked(true);
    });

    return () => unsubscribe();
  }, []);
useEffect(() => {
  window.__closeStory = () => {
    setStoryOpen(false);
  };

  return () => {
    delete window.__closeStory;
  };
}, []);
  // show button after boot delay
  useEffect(() => {
    const t = setTimeout(() => {
      setShowButton(true);
    }, 2000);

    return () => clearTimeout(t);
  }, []);

  // warning overlay after 15s
  useEffect(() => {
    const t = setTimeout(() => {
      setShowWarning(true);
    }, 5000);

    return () => clearTimeout(t);
  }, []);

  const handleStart = async () => {
    if (!startUnlocked || started) return;

    setStarted(true);

    try {
      await startMusic();
    } catch (err) {
      console.error(err);
    }

    onFinish?.();
  };

  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center ">

      {/* TEXT MODULE */}
      <LContent />

      {/* START MODULE */}
      {showButton && (
        <StartSection
          unlocked={startUnlocked}
          started={started}
          onStart={handleStart}
        />
      )}

{showWarning && (
  <Warning
    onAccept={() => {
      setShowWarning(false);
      setStoryOpen(true); // 🚀 open story after accept
    }}
  />
)}
{storyOpen && (
  <StoryOv onClose={() => setStoryOpen(false)} />
)}
    </div>
  );
};

export default LoadingCore;