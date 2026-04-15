import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Lenis from "lenis";

import Home from "./components/Home";
import ITSupport from "./components/it/ITSupport";
import CV from "./components/pages/CV"
import Contact from "./components/pages/Contact"
import TerminalOv from "./components/it/TerminalOv";

import { AudioProvider } from "./components/ui/devices/audio/AudiotContext";
import MPT from "./components/ui/devices/MPT";

const App = () => {
  new Lenis({ autoRaf: true });

  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <BrowserRouter>
      <AudioProvider>
        <Routes>
          <Route path="/" element={<Home setTerminalOpen={setTerminalOpen} />} />
          <Route path="/it/itSupport" element={<ITSupport />} />
          <Route path="/pages/cv" element={<CV />} />
           <Route path="/pages/contact" element={<Contact />} />
        </Routes>

      
        <MPT />

        {terminalOpen && (
          <TerminalOv onClose={() => setTerminalOpen(false)} />
        )}
      </AudioProvider>
    </BrowserRouter>
  );
};

export default App;