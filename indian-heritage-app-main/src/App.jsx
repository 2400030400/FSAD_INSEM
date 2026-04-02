import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Monuments from "./pages/Monuments";
import VirtualTours from "./pages/VirtualTours";
import Admin from "./pages/Admin";
import Creator from "./pages/Creator";
import Guide from "./pages/Guide";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/monuments" element={<Monuments />} />
          <Route path="/tours" element={<VirtualTours />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/creator" element={<Creator />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;