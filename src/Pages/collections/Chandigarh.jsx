import React from "react";
import { Link } from "react-router-dom";
import Chandigarh1 from "../../assets/collections/CollectionChandigarh1.webp";
import Chandigarh2 from "../../assets/collections/CollectionChandigarh2.webp";
import Chandigarh3 from "../../assets/collections/CollectionChandigarh3.webp";
import Chandigarh4 from "../../assets/collections/CollectionChandigarh4.webp";
import Chandigarh5 from "../../assets/collections/CollectionChandigarh5.webp";
import Chandigarh6 from "../../assets/collections/CollectionChandigarh6.webp";

// Example product data
const products = [
  {
    id: 1,
    name: "Citrine Lounge Chair",
    oldPrice: "₹8,995",
    price: "₹6,995",
    image: Chandigarh1, // replace with real image
  },
  {
    id: 2,
    name: "Jade Lounge Chair",
    oldPrice: "₹12,495",
    price: "₹9,995",
    image: Chandigarh2,
  },
  {
    id: 3,
    name: "The Chandigarh Lounge Chair",
    oldPrice: "₹14,995",
    price: "₹11,995",
    image: Chandigarh3,
  },
//   {
//     id: 4,
//     name: "Thonet No. 18 Lounge Chair",
//     oldPrice: "₹17,495",
//     price: "₹13,995",
//     image: can4,
//   },
  {
    id: 5,
    name: "Thonet No. 14 Lounge Chair",
    oldPrice: "₹9,995",
    price: "₹7,995",
    image: Chandigarh5,
  },
  {
    id: 6,
    name : "Cane Wall Lamp 14",
    oldPrice: "₹11,495",
    price: "₹8,995",
    image: Chandigarh6,
  },
  {
    id: 7,
    name: "Cane Chair Lamp 10",
    oldPrice: "₹14,495",
    price: "₹11,995",
    image: Chandigarh6,
  }
    ,
];

export default function Chandigarh() {
  return (
    <div className="p-10">
      {/* Breadcrumb */}
     <p className="text-sm text-gray-600 mb-6">
  <Link
    to="/"
    className="hover:underline hover:text-black"
  >
    Home
  </Link>
  <span className="mx-1">›</span>
  <span className="text-gray-800">Chandigarh Collection</span>
</p>

      {/* Page Title */}
      <h1 className="text-4xl font-serif mb-6">Chandigarh Collection</h1>
      {/* Sort Dropdown */}
      <div className="mb-8">
        <label className="font-semibold mr-2">Sort by</label>
        <select className="border px-3 py-1 rounded">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded p-4 flex flex-col items-center"
          >
            <img
              src={product.image}
              alt={product.name}
              className="mb-4 w-full h-64 object-contain"
            />
            <h2 className="mb-2 text-lg text-center">{product.name}</h2>
            <div className="text-center">
              <span className="line-through text-gray-400 mr-2">
                {product.oldPrice}
              </span>
              <span className="font-semibold">{product.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
