import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../components/Home";
import ITSupport from "../components/it/ITSupport";
import CV from "../components/pages/CV";
import Contact from "../components/pages/Contact";
import Projectss from "../components/pages/Projectss";
import AlgMap from "../components/algorithm/AlgMap";
import LoadingCore from "../components/LoadingCore";

const AppRoutes = ({ setTerminalOpen, setMpt }) => {
  return (
    <Routes>

      {/* 🔥 ENTRY POINT (BOOT / LOADING SCREEN) */}
      <Route path="/" element={<LoadingCore />} />

      {/* 🚀 HOME PAGE (AFTER START BUTTON) */}
      <Route
        path="/home"
        element={
          <Home
            setTerminalOpen={setTerminalOpen}
            setMpt={setMpt}
          />
        }
      />

      {/* OPTIONAL: fallback redirect (prevents blank routes) */}
      <Route path="*" element={<Navigate to="/" replace />} />

      {/* OTHER PAGES */}
      <Route path="/algmap" element={<AlgMap />} />
      <Route path="/it/itSupport" element={<ITSupport setMpt={setMpt} />} />
      <Route path="/pages/projectss" element={<Projectss setMpt={setMpt} />} />
      <Route path="/pages/cv" element={<CV setMpt={setMpt} />} />
      <Route path="/pages/contact" element={<Contact setMpt={setMpt} />} />

    </Routes>
  );
};

export default AppRoutes;