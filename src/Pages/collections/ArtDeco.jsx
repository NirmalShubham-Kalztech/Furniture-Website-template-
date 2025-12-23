import React from "react";
import { Link } from "react-router-dom";
import artDeco1 from "../../assets/collections/collectionsArtDeco1.webp";
import artDeco2 from "../../assets/collections/collectionsArtDeco2.webp";
import artDeco3 from "../../assets/collections/collectionsArtDeco3.webp";
import artDeco4 from "../../assets/collections/collectionsArtDeco4.webp";
import artDeco5 from "../../assets/collections/collectionsArtDeco5.webp";
import artDeco6 from "../../assets/collections/collectionsArtDeco6.webp";
import artDeco7 from "../../assets/collections/collectionsArtDeco7.webp";

// Example product data
const products = [
  {
    id: 1,
    name: "Art Deco Wall Lamp 07",
    oldPrice: "₹8,995",
    price: "₹6,995",
    image: artDeco1, // replace with real image
  },
  {
    id: 2,
    name: "Art Deco Wall Lamp 21",
    oldPrice: "₹12,495",
    price: "₹9,995",
    image: artDeco2,
  },
  {
    id: 3,
    name: "Art Deco Lamp 17",
    oldPrice: "₹14,995",
    price: "₹11,995",
    image: artDeco3,
  },
  {
    id: 4,
    name: "Art Deco Table Lamp 03",
    oldPrice: "₹17,495",
    price: "₹13,995",
    image: artDeco4,
  },
  {
    id: 5,
    name: "Art Deco Wall Lamp 09",
    oldPrice: "₹9,995",
    price: "₹7,995",
    image: artDeco5,
  },
  {
    id: 6,
    name : "Art Deco Wall Lamp 14",
    oldPrice: "₹11,495",
    price: "₹8,995",
    image: artDeco6,
  },
  {
    id: 7,
    name: "Art Deco Table Lamp 10",
    oldPrice: "₹14,495",
    price: "₹11,995",
    image: artDeco7,
  }
    ,
];

export default function ArtDeco() {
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
  <span className="text-gray-800">Art Deco Collection</span>
</p>

      {/* Page Title */}
      <h1 className="text-4xl font-serif mb-6">Art Deco Collection</h1>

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
