import { BrowserRouter, Routes, Route } from "react-router-dom";
import Lenis from "lenis";

import Home from "./components/Home";
import ITSupport from "./components/it/ITSupport";
import { AudioProvider } from "./components/ui/devices/audio/AudiotContext";
import GameOverlay from "./components/ui/devices/GameOverlay";
import MPT from "./components/ui/devices/MPT";

import "./styles/audio.css";

const App = () => {
  // Smooth scroll
  new Lenis({ autoRaf: true });

  return (
    <BrowserRouter>
      <AudioProvider>
        <Routes>
          <Route path="/" element={<Home />} />
         <Route path="/it/ITSupport" element={<ITSupport />} />
           </Routes>

        {/* Global overlays */}
        <GameOverlay />

        <MPT />
      </AudioProvider>
    </BrowserRouter>
  );
};

export default App;
