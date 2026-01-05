import React from "react";
import { Link } from "react-router-dom";

import livingsofa1 from "../../assets/Furniture/Livingsofa1.webp";
import livingsofa2 from "../../assets/Furniture/Livingsofa2.webp";
import livingsofa3 from "../../assets/Furniture/Livingsofa3.webp";
import livingsofa4 from "../../assets/Furniture/Livingsofa4.webp";

import LivingRocking1 from "../../assets/Furniture/LivingRocking1.webp";
import LivingRocking2 from "../../assets/Furniture/LivingRocking2.webp";

import Livinglounge1 from "../../assets/Furniture/Livinglounge1.webp";
import Livinglounge2 from "../../assets/Furniture/Livinglounge2.webp";
import Livinglounge3 from "../../assets/Furniture/Livinglounge3.webp";
import Livinglounge4 from "../../assets/Furniture/Livinglounge4.webp";

export default function Living() {
  const sofas = [
    { name: "Nordic Sofa", price: "₹ 49,995", oldPrice: "₹ 62,495", image: livingsofa1 },
    { name: "Hygge Sofa", price: "₹ 87,995", oldPrice: "₹ 109,994", image: livingsofa2 },
    { name: "The Sierra Sofa", price: "₹ 79,995", oldPrice: "₹ 99,995", image: livingsofa3 },
    { name: "Vero Sectional Sofa", price: "₹ 199,995", image: livingsofa4 },
  ];

  const rockingChairs = [
    { name: "Hygge Rocking Chair", price: "₹ 21,995", oldPrice: "₹ 27,494", image: LivingRocking1, badge: "Ready to Ship" },
    { name: "Oda Rocking Chair", price: "₹ 44,299", oldPrice: "₹ 55,374", image: LivingRocking2 },
  ];

  const loungeChairs = [
    { name: "Amelia Lounge Chair", price: "₹ 39,995", oldPrice: "₹ 49,995", image: Livinglounge1 },
    { name: "Chihiro Swivel Lounge Chair", price: "₹ 39,495", oldPrice: "₹ 49,369", image: Livinglounge2, badge: "Ready to Ship" },
    { name: "Amari Lounge Chair", price: "₹ 22,599", oldPrice: "₹ 28,250", image: Livinglounge3 },
    { name: "The Chandigarh Chair", price: "₹ 19,995", oldPrice: "₹ 25,995", image: Livinglounge4, reviews: 5 },
  ];

  const renderProductCard = (product) => (
    <div key={product.name} className="bg-white border p-4 hover:shadow-lg transition relative">
      <div className="relative mb-4 h-72 w-full overflow-hidden bg-[#f3f3f3]">
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#7fa36c] text-white text-xs px-2 py-1 z-10">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <h3 className="font-serif text-lg mb-1">{product.name}</h3>
      {product.oldPrice && <p className="text-sm text-gray-400 line-through">{product.oldPrice}</p>}
      <p className="font-semibold">{product.price}</p>

      {product.reviews && (
        <div className="flex items-center gap-1 text-sm mt-1">
          {"★".repeat(product.reviews)} <span className="ml-1 text-gray-500">{product.reviews} Reviews</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="px-12 py-10 bg-[#faf7f2]">
      {/* PAGE INTRO */}
      <h1 className="text-4xl font-serif mb-2">Living Furniture</h1>
      <p className="text-gray-600 mb-10">
        Comfortable and stylish furniture for your living room.
      </p>

      {/* SOFAS SECTION */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif">Sofas</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Sort by</span>
            <select className="border bg-transparent px-2 py-1 outline-none">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {sofas.map(renderProductCard)}
        </div>
      </section>

      {/* ROCKING CHAIRS SECTION */}
      <section className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif">Rocking Chairs</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Sort by</span>
            <select className="border bg-transparent px-2 py-1 outline-none">
              <option>Best selling</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {rockingChairs.map(renderProductCard)}
        </div>
      </section>

      {/* LOUNGE CHAIRS SECTION */}
      <section className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif">Lounge Chairs</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Sort by</span>
            <select className="border bg-transparent px-2 py-1 outline-none">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {loungeChairs.map(renderProductCard)}
        </div>
      </section>
    </div>
  );
}
