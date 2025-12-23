import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";

// Collections pages
import Aira from "./Pages/collections/Aira";
import ArtDeco from "./Pages/collections/ArtDeco";
import Cafe from "./Pages/collections/Cafe";
import Cane from "./Pages/collections/Cane";
import Chandigarh from "./Pages/collections/Chandigarh";
import Jardin from "./Pages/collections/Jardin";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Collections Routes */}
        <Route path="/collections/aira" element={<Aira />} />
        <Route path="/collections/art-deco" element={<ArtDeco />} />
        <Route path="/collections/cafe" element={<Cafe />} />
        <Route path="/collections/cane" element={<Cane />} />
        <Route path="/collections/chandigarh" element={<Chandigarh />} />
        <Route path="/collections/jardin" element={<Jardin />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
