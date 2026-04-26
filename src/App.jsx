import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Lenis from "lenis";
import ScrollToTop from "./components/atoms/ScrollToTop";
import Home from "./components/Home";
import ITSupport from "./components/it/ITSupport";
import CV from "./components/pages/CV";
import Contact from "./components/pages/Contact";
import TerminalOv from "./components/it/TerminalOv";
import Projectss from "./components/pages/Projectss";

import { AudioProvider } from "./components/ui/devices/audio/AudiotContext";
import MPT from "./components/ui/devices/MPT";
import Projects from "./components/Projects";

// ✅ ADD THIS
import RootPanel from "./components/layouts/RootPanel";

import AlgMap from "./components/algorithm/AlgMap";
import LoadingCore from "./components/LoadingCore";
const App = () => {
  new Lenis({ autoRaf: true });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [showMpt, setMpt] = useState(false);

  return (
    <>      <BrowserRouter>
      <AudioProvider>
 <ScrollToTop /> 


        <Routes>
 <Route path="/algmap" element={<AlgMap />} />
 <Route path="/loadingcore" element={<LoadingCore />} />


          <Route path="/" element={<Home setTerminalOpen={setTerminalOpen} setMpt={setMpt} />} />
          <Route path="/it/itSupport" element={<ITSupport setMpt={setMpt} />} />
          <Route path="/pages/projectss" element={<Projectss setMpt={setMpt} />} />
          <Route path="/pages/cv" element={<CV setMpt={setMpt} />} />
          <Route path="/pages/contact" element={<Contact setMpt={setMpt} />} />
        </Routes>

        {/* GLOBAL UI OVERLAYS */}
        <MPT open={showMpt} onClose={() => setMpt(false)} />

        {terminalOpen && (
          <TerminalOv onClose={() => setTerminalOpen(false)} />
        )}

        {/* ✅ NEW: GLOBAL COMMAND DOCK */}
        <RootPanel
          setTerminalOpen={setTerminalOpen}
        />

      </AudioProvider>
    </BrowserRouter>
    </>

  );
};

export default App;