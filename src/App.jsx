import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import Lenis from "lenis";

import ScrollToTop from "./components/atoms/ScrollToTop";
import AppRoutes from "./routes/AppRoutes";

import { AudioProvider } from "./components/ui/devices/audio/AudiotContext";
import MPT from "./components/ui/devices/MPT";
import TerminalOv from "./components/it/TerminalOv";
import RootPanel from "./components/layouts/RootPanel";

const App = () => {
  new Lenis({ autoRaf: true });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [showMpt, setMpt] = useState(false);

  return (
    <BrowserRouter>
      <AudioProvider>

        <ScrollToTop />

        <AppRoutes
          setTerminalOpen={setTerminalOpen}
          setMpt={setMpt}
        />

        {/* GLOBAL UI OVERLAYS */}
        <MPT open={showMpt} onClose={() => setMpt(false)} />

        {terminalOpen && (
          <TerminalOv onClose={() => setTerminalOpen(false)} />
        )}

        <RootPanel setTerminalOpen={setTerminalOpen} />

      </AudioProvider>
    </BrowserRouter>
  );
};

export default App;