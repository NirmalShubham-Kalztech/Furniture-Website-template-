import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full font-serif overflow-x-hidden">

      {/* TOP BAR */}
      <div className="bg-[#f3e0b5] w-full px-4 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl md:text-3xl font-semibold text-[#1f3d3a]"
        >
          Demo Furniture
        </Link>

        {/* Search - Desktop only */}
        <div className="hidden md:flex w-[40%] bg-white border">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="w-full px-4 py-2 outline-none bg-white"
          />
          <button className="bg-[hsl(10,66%,93%)] px-4">🔍</button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 md:gap-6 text-xl">
          <span className="hidden sm:inline">♡</span>
          <span className="hidden sm:inline">👤</span>
          <span>🛒</span>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* DESKTOP MENU */}
      <nav className="hidden md:flex bg-[#f3e0b5] px-8 py-3 gap-8 text-sm font-medium">

        {/* Our Collections */}
        <div
          className="relative"
          onMouseEnter={() => setOpenMenu("collections")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="cursor-pointer">Our Collections</span>

          {openMenu === "collections" && (
            <div className="absolute top-full left-0 bg-white shadow-lg mt-3 w-64 z-50">
              <ul className="py-3">
                {["Aira", "Art Deco", "Cane", "Chandigarh", "Cafe", "Jardin"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        to={`/collections/${item
                          .toLowerCase()
                          .replace(" ", "-")}`}
                        className="block px-5 py-2 hover:bg-gray-100"
                      >
                        {item} Collection
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Furniture */}
        <div
          className="relative"
          onMouseEnter={() => setOpenMenu("furniture")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span className="cursor-pointer">Furniture</span>

          {openMenu === "furniture" && (
            <div className="absolute top-full left-0 bg-white shadow-lg mt-3 w-56 z-50">
              <ul className="py-3">
                <li>
                  <Link
                    to="/furniture/living"
                    className="block px-5 py-2 hover:bg-gray-100"
                  >
                    Living
                  </Link>
                </li>
                <li>
                  <Link
                    to="/furniture/dining"
                    className="block px-5 py-2 hover:bg-gray-100"
                  >
                    Dining
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        <Link to="/lighting">Lighting</Link>
        <Link to="/decor">Decor</Link>
        <Link to="/garden">Garden</Link>
        <Link to="/clearance">Clearance</Link>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-[#f3e0b5] border-t w-full overflow-x-hidden">
          <ul className="flex flex-col text-sm font-medium">

            <li className="border-b">
              <Link
                to="/"
                className="block px-6 py-4"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
            </li>

            <li className="border-b px-6 py-4 font-semibold">
              Our Collections
            </li>

            {["Aira", "Art Deco", "Cane", "Chandigarh", "Cafe", "Jardin"].map(
              (item) => (
                <li key={item}>
                  <Link
                    to={`/collections/${item
                      .toLowerCase()
                      .replace(" ", "-")}`}
                    className="block px-6 py-2 text-gray-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item}
                  </Link>
                </li>
              )
            )}

            <li className="border-t px-6 py-4 font-semibold">Furniture</li>

            <li>
              <Link
                to="/furniture/living"
                className="block px-6 py-2"
                onClick={() => setMobileOpen(false)}
              >
                Living
              </Link>
            </li>

            <li>
              <Link
                to="/furniture/dining"
                className="block px-6 py-2"
                onClick={() => setMobileOpen(false)}
              >
                Dining
              </Link>
            </li>

            <li className="border-t">
              <Link
                to="/lighting"
                className="block px-6 py-4"
                onClick={() => setMobileOpen(false)}
              >
                Lighting
              </Link>
            </li>

            <li>
              <Link
                to="/decor"
                className="block px-6 py-4"
                onClick={() => setMobileOpen(false)}
              >
                Decor
              </Link>
            </li>

            <li>
              <Link
                to="/garden"
                className="block px-6 py-4"
                onClick={() => setMobileOpen(false)}
              >
                Garden
              </Link>
            </li>

            <li>
              <Link
                to="/clearance"
                className="block px-6 py-4"
                onClick={() => setMobileOpen(false)}
              >
                Clearance
              </Link>
            </li>

          </ul>
        </div>
      )}
    </header>
  );
}
