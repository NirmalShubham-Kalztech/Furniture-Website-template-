import React from "react";
import { Link } from "react-router-dom";

import aira1 from "../../assets/collections/collectionsAira1.webp";
import aira2 from "../../assets/collections/collectionsAira2.jpg";
import aira3 from "../../assets/collections/collectionsAira3.jpg";
import aira4 from "../../assets/collections/collectionsAira4.jpg";
import aira5 from "../../assets/collections/collectionsAira5.jpg";
import aira6 from "../../assets/collections/collectionsAira6.jpg";
import aira7 from "../../assets/collections/collectionsAira7.jpg";
import aira8 from "../../assets/collections/collectionsAira8.jpg";
import aira9 from "../../assets/collections/collectionsAira9.jpg";
import aira10 from "../../assets/collections/collectionsAira10.jpg";
const products = [
  {
    id: 1,
    name: "Aira Centre Table No. 18",
    image: aira1,
    oldPrice: "₹ 74,995",
    price: "₹ 59,995",
  },
  {
    id: 2,
    name: "Aira Console",
    image: aira2,
    oldPrice: "₹ 68,999",
    price: "₹ 54,995",
  },
  {
    id: 3,
    name: "Aira Side Table No. 9",
    image: aira3,
    price: "₹ 34,995",
  },
  {
    id: 4,
    name: "Aira Side Table No. 7",
    image: aira4,
    price: "₹ 34,995",
  },
  {
    id: 5,
    name: "Aira Centre Table No. 18",
    image: aira5,
    oldPrice: "₹ 74,995",
    price: "₹ 59,995",
  },
  {
    id: 6,
    name: "Aira Console",
    image: aira6,
    oldPrice: "₹ 68,999",
    price: "₹ 54,995",
  },
  {
    id: 7,
    name: "Aira Side Table No. 9",
    image: aira7,
    price: "₹ 34,995",
  },
  {
    id: 8,
    name: "Aira Side Table No. 7",
    image: aira8,
    price: "₹ 34,995",
  },
  {
    id: 9,
    name: "Aira Centre Table No. 18",
    image: aira9,
    price: "₹ 59,995"
  },
  {
    id: 10,
    name: "Aira Side Table No. 7",
    image: aira10,
    price: "₹ 34,995"
  }
];

export default function Aira() {
  return (
    <div className="bg-[#fbf7ef] px-10 py-12 font-serif">

      {/* Breadcrumb */}
      
<p className="text-sm text-gray-600 mb-6">
  <Link
    to="/"
    className="hover:underline hover:text-black"
  >
    Home
  </Link>
  <span className="mx-1">›</span>
  <span className="text-gray-800">Aira Collection</span>
</p>

      {/* Heading */}
      <h1 className="text-5xl mb-10">Aira Collection</h1>

      {/* Sort */}
      <div className="flex items-center gap-3 mb-10">
        <span className="text-sm">Sort by</span>
        <select className="border px-3 py-2 text-sm bg-white">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-[#fffaf2] p-5 border hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="bg-white p-6 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-lg mb-2">{item.name}</h3>

            {/* Price */}
            {item.oldPrice && (
              <p className="text-sm line-through text-gray-500">
                {item.oldPrice}
              </p>
            )}
            <p className="text-lg font-semibold">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
