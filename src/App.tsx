import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Financial from "./pages/Financial";
import OEM from "./pages/OEM";
import Robots from "./pages/Robots";
import Agents from "./pages/Agents";
import Roadmap from "./pages/Roadmap";
import Risk from "./pages/Risk";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/financial" element={<Financial />} />
          <Route path="/oem" element={<OEM />} />
          <Route path="/robots" element={<Robots />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/risk" element={<Risk />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
