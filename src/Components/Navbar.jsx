import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header className="w-full font-serif">

      {/* TOP BAR */}
      <div className="bg-[#f3e0b5] px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-3xl font-semibold text-[#1f3d3a]">
          Demo Furniture
        </Link>

        {/* Search */}
        <div className="hidden md:flex w-[40%] bg-white border">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="w-full px-4 py-2 outline-none bg-white"
          />
          <button className="bg-[hsl(10,66%,93%)] px-4">🔍</button>
        </div>

        {/* Icons */}
        <div className="flex gap-6 text-xl">
          <span className="cursor-pointer">♡</span>
          <span className="cursor-pointer">👤</span>
          <span className="cursor-pointer">🛒</span>
        </div>
      </div>

      {/* MAIN MENU */}
      <nav className="bg-[#f3e0b5] px-8 py-3 flex gap-8 text-sm font-medium">

        {/* OUR COLLECTIONS */}
        <div
          className="relative"
          onMouseEnter={() => setOpenMenu("collections")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="cursor-pointer">Our Collections</span>

          {openMenu === "collections" && (
            <div className="absolute top-full left-0 bg-white shadow-lg mt-3 w-64 z-50">
              <ul className="py-3">
                <li>
                  <Link to="/collections/aira" className="block px-5 py-2 hover:bg-gray-100">
                    Aira Collection
                  </Link>
                </li>
                <li>
                  <Link to="/collections/art-deco" className="block px-5 py-2 hover:bg-gray-100">
                    Art Deco Collection
                  </Link>
                </li>
                <li>
                  <Link to="/collections/cane" className="block px-5 py-2 hover:bg-gray-100">
                    Cane Collection
                  </Link>
                </li>
                <li>
                  <Link to="/collections/chandigarh" className="block px-5 py-2 hover:bg-gray-100">
                    Chandigarh Collection
                  </Link>
                </li>
                <li>
                  <Link to="/collections/cafe" className="block px-5 py-2 hover:bg-gray-100">
                    Cafe Collection
                  </Link>
                </li>
                <li>
                  <Link to="/collections/jardin" className="block px-5 py-2 hover:bg-gray-100">
                    Jardin Collection
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Furniture */}
        <span className="cursor-pointer">Furniture</span>

        {/* Lighting */}
        <span className="cursor-pointer">Lighting</span>

        {/* Decor */}
        <span className="cursor-pointer">Decor</span>

        {/* Garden */}
        <span className="cursor-pointer">Garden</span>

        {/* Clearance */}
        <span className="cursor-pointer ">Clearance Sale</span>
      </nav>
    </header>
  );
}
