import { Routes, Route } from "react-router-dom";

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
      <Route
        path="/"
        element={
          <Home
            setTerminalOpen={setTerminalOpen}
            setMpt={setMpt}
          />
        }
      />

      <Route path="/algmap" element={<AlgMap />} />
      <Route path="/loadingcore" element={<LoadingCore />} />

      <Route
        path="/it/itSupport"
        element={<ITSupport setMpt={setMpt} />}
      />

      <Route
        path="/pages/projectss"
        element={<Projectss setMpt={setMpt} />}
      />

      <Route path="/pages/cv" element={<CV setMpt={setMpt} />} />
      <Route path="/pages/contact" element={<Contact setMpt={setMpt} />} />
    </Routes>
  );
};

export default AppRoutes;