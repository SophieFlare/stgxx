import { useEffect, useState } from "react";
import { useAudio } from "./ui/devices/audio/AudiotContext";
import { on } from "./network/terminal/eventBus";
import { useNavigate } from "react-router-dom";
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
const navigate = useNavigate();
  // unlock listener
  useEffect(() => {
    const unsubscribe = on("CONNECT_SOPO", () => {
      setStartUnlocked(true);
    });

    return () => unsubscribe();
  }, []);

  // story close bridge
  useEffect(() => {
    window.__closeStory = () => {
      setStoryOpen(false);
    };

    return () => {
      delete window.__closeStory;
    };
  }, []);

  // start button delay
  useEffect(() => {
    const t = setTimeout(() => {
      setShowButton(true);
    }, 2000);

    return () => clearTimeout(t);
  }, []);

  // ⚠️ WARNING (SESSION ONLY)
  useEffect(() => {
    const seen = sessionStorage.getItem("warningSeen");

    if (seen) return;

    const timer = setTimeout(() => {
      setShowWarning(true);
      sessionStorage.setItem("warningSeen", "true"); // mark for this session only
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

const handleStart = async () => {
  if (!startUnlocked || started) return;

  setStarted(true);
  setShowButton(false);

  try {
    await startMusic();
  } catch (err) {
    console.error(err);
  }

  setTimeout(() => {
    navigate("/home"); // 🚀 OPEN HOME PAGE
  }, 300);
};

  return (
    <div className="bg-black min-h-screen flex flex-col justify-center items-center">

      <LContent />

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
            setStoryOpen(true);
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