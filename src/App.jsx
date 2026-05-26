import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Stomatologia from "./pages/Stomatologia";
import ONas from "./pages/ONas";
import NasiLekarze from "./pages/NasiLekarze";
import Kontakt from "./pages/Kontakt";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="stomatologia" element={<Stomatologia />} />
        <Route path="o-nas" element={<ONas />} />
        <Route path="nasi-lekarze" element={<NasiLekarze />} />
        <Route path="kontakt" element={<Kontakt />} />
      </Route>
    </Routes>
  );
}

export default App;
