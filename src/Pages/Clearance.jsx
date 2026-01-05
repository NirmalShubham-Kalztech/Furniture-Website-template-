import { Link } from "react-router-dom";

import Clearance1 from "../assets/clearance/clearance1.webp";
import Clearance2 from "../assets/clearance/clearance2.webp";
import Clearance3 from "../assets/clearance/clearance3.webp";
import Clearance4 from "../assets/clearance/clearance4.webp";
import Clearance5 from "../assets/clearance/clearance5.webp";
import Clearance6 from "../assets/clearance/clearance6.webp";
import Clearance7 from "../assets/clearance/clearance7.webp";
import Clearance8 from "../assets/clearance/clearance8.webp";
import Clearance9 from "../assets/clearance/clearance9.webp";
import Clearance10 from "../assets/clearance/clearance10.webp";
import Clearance11 from "../assets/clearance/clearance11.webp";
import Clearance12 from "../assets/clearance/clearance12.webp";
import Clearance13 from "../assets/clearance/clearance13.webp";
import Clearance14 from "../assets/clearance/clearance14.webp";
import Clearance15 from "../assets/clearance/clearance15.webp";
// import Clearance16 from "../assets/clearance/clearance16.webp";
import Clearance17 from "../assets/clearance/clearance17.webp";


export default function Clearance() {
  const products = [
    {
      id: 1,
      name: "I Popsicle Cane Chair",
      image: Clearance1,
      oldPrice: "₹ 14,995",
      price: "₹ 11,995",
      ready: true,
    },
    {
      id: 2,
      name: "Botanic Wall Lamp",
      image: Clearance2,
      oldPrice: "₹ 6,000",
      price: "₹ 3,840",
      ready: true,
    },
    {
      id: 3,
      name: "Loom Lounge Chair 9",
      image: Clearance3,
      oldPrice: "₹ 31,295",
      price: "₹ 21,495",
      ready: true,
    },
    {
      id: 4,
      name: "Pantai Pendant Lamp 9",
      image: Clearance4,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },

    {
      id: 5,
      name: "Pantai Pendant Lamp 9",
      image: Clearance5,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },
    {
      id: 6,
      name: "I Popsicle Cane Chair",
      image: Clearance6,
      oldPrice: "₹ 14,995",
      price: "₹ 11,995",
      ready: true,
    },
    {
      id: 7,
      name: "Botanic Wall Lamp",
      image: Clearance7,
      oldPrice: "₹ 6,000",
      price: "₹ 3,840",
      ready: true,
    },
    {
      id: 8,
      name: "Loom Lounge Chair 9",
      image: Clearance8,
      oldPrice: "₹ 31,295",
      price: "₹ 21,495",
      ready: true,
    },
    {
      id: 9,
      name: "Pantai Pendant Lamp 9",
      image: Clearance9,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },

    {
      id: 10,
      name: "Pantai Pendant Lamp 9",
      image: Clearance10,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },
    {
      id: 11,
      name: "I Popsicle Cane Chair",
      image: Clearance11,
      oldPrice: "₹ 14,995",
      price: "₹ 11,995",
      ready: true,
    },
    {
      id: 12,
      name: "Botanic Wall Lamp",
      image: Clearance12,
      oldPrice: "₹ 6,000",
      price: "₹ 3,840",
      ready: true,
    },
    {
      id: 13,
      name: "Loom Lounge Chair 9",
      image: Clearance13,
      oldPrice: "₹ 31,295",
      price: "₹ 21,495",
      ready: true,
    },
    {
      id: 14,
      name: "Pantai Pendant Lamp 9",
      image: Clearance14,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },

    {
      id: 15,
      name: "Pantai Pendant Lamp 9",
      image: Clearance15,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },

  
{
      id: 17,
      name: "Pantai Pendant Lamp 9",
      image: Clearance17,
      oldPrice: "₹ 36,421",
      price: "₹ 23,310",
      ready: true,
    },



  ];

  return (
    <div className="px-6 md:px-12 py-10 bg-[#faf7f2] min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:underline">Home</Link>
        &nbsp;›&nbsp; Clearance Sale
      </p>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-serif mb-16">
        Clearance Sale
      </h1>

      {/* Sort */}
      <div className="flex justify-between items-center mb-12">
        <div></div>
        <div className="flex items-center gap-2 text-sm">
          <span>Sort by</span>
          <select className="bg-transparent outline-none cursor-pointer">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {products.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 bg-[#faf7f2] p-4 relative group"
          >
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2 z-10">
              {item.ready && (
                <span className="bg-[#7fa35c] text-white text-xs px-3 py-1">
                  Ready to Ship
                </span>
              )}
            </div>
            <div className="absolute top-4 right-4 z-10">
              <span className="bg-[#ff8f8f] text-white text-xs px-3 py-1">
                Clearance Sale
              </span>
            </div>

            {/* Image */}
            <div className="overflow-hidden mb-6">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Name */}
            <h3 className="font-serif text-lg mb-2">
              {item.name}
            </h3>

            {/* Price */}
            <p className="text-gray-500 line-through text-sm">
              {item.oldPrice}
            </p>
            <p className="text-gray-900 font-medium">
              {item.price}
            </p>

            {/* Hover Icons */}
            <div className="absolute right-4 bottom-28 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition">
              <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">
                👁
              </button>
              <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">
                ♡
              </button>
              <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">
                ⇄
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
