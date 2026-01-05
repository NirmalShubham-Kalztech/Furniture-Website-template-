import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import Lighting from "./Pages/Lighting";
import Decor from "./Pages/Decor";
import Clearance from "./Pages/Clearance";
import Gerden from "./Pages/Gerden";

// Collections pages
import Aira from "./Pages/collections/Aira";
import ArtDeco from "./Pages/collections/ArtDeco";
import Cafe from "./Pages/collections/Cafe";
import Cane from "./Pages/collections/Cane";
import Chandigarh from "./Pages/collections/Chandigarh";
import Jardin from "./Pages/collections/Jardin";

// Furniture pages
import Living from "./Pages/furniture/Living";
import Dining from "./Pages/furniture/Dining";
import Outdoor from "./Pages/furniture/Outdoor";
import Study from "./Pages/furniture/Study";
import NewArrivals from "./Pages/furniture/NewArrivals";

function App() {
  return (
    // 🔥 GLOBAL WRAPPER (MOST IMPORTANT)
    <div className="w-full min-h-screen overflow-x-hidden">
      
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="w-full overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Collections Routes */}
          <Route path="/collections/aira" element={<Aira />} />
          <Route path="/collections/art-deco" element={<ArtDeco />} />
          <Route path="/collections/cafe" element={<Cafe />} />
          <Route path="/collections/cane" element={<Cane />} />
          <Route path="/collections/chandigarh" element={<Chandigarh />} />
          <Route path="/collections/jardin" element={<Jardin />} />

          {/* Furniture Routes */}
          <Route path="/furniture/living" element={<Living />} />
          <Route path="/furniture/dining" element={<Dining />} />
          <Route path="/furniture/outdoor" element={<Outdoor />} />
          <Route path="/furniture/study" element={<Study />} />
          <Route path="/furniture/new-arrivals" element={<NewArrivals />} />

          <Route path="/lighting" element={<Lighting />} />
          <Route path="/decor" element={<Decor />} />
          <Route path="/garden" element={<Gerden />} />
          <Route path="/clearance" element={<Clearance />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
