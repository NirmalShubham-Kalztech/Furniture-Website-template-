import { Link } from "react-router-dom";

import garden1 from "../assets/Garden/planters1.avif";
import garden2 from "../assets/Garden/planters2.avif";
import garden3 from "../assets/Garden/planters3.avif";
import garden from "../assets/Garden/garden.webp";

export default function Garden() {
  const gardenCategories = [
    { name: "Planters", image: garden1 },
    { name: "Accessories", image: garden2 },
    { name: "Outdoor", image: garden3 },
  ];

  const products = [
  {
    id: 1,
    name: "Perisi Planter",
    image: garden,
    oldPrice: "₹ 7,750",
    price: "₹ 6,200",
  },
];

const frpProducts = [
  {
    id: 1,
    name: "Malabar Planter",
    image: garden1,
    oldPrice: "₹ 8,750",
    price: "₹ 7,000",
  },
  {
    id: 2,
    name: "Hourglass Brass Series",
    image: garden2,
    oldPrice: "₹ 5,508 – ₹ 22,626",
    price: "₹ 4,406 – ₹ 18,101",
  },
  {
    id: 3,
    name: "Rolld Small with Wood Stands",
    image: garden3,
    oldPrice: "₹ 6,728",
    price: "₹ 5,382",
  },
  {
    id: 4,
    name: "Reservoir Series",
    image: garden1,
    oldPrice: "₹ 28,215",
    price: "₹ 22,572",
  },
];



  return (
    <div className="px-6 md:px-12 py-10 bg-[#faf7f2] min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-600 mb-8">
        <Link to="/" className="hover:underline">Home</Link>
        &nbsp;&gt;&nbsp; Garden
      </p>
  
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-serif mb-14">
        Garden
      </h1>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl">
        {gardenCategories.map((item, index) => (
          <div
            key={index}
            className="text-center cursor-pointer group"
          >
            {/* Image */}
            <div className="overflow-hidden mb-6">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[280px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Name */}
            <h3 className="font-serif text-xl text-[#1f2937]">
              {item.name}
            </h3>
          </div>
        ))}
      </div>


      {/* Product Listing */}
<div className="mt-20 max-w-6xl">

  {/* Heading + Sort */}
  <div className="flex justify-between items-center mb-10">
    <h2 className="text-3xl md:text-4xl font-serif">
      Wooden Planters
    </h2>

    
  </div>

  {/* Products Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
    {products.map((item) => (
      <div
        key={item.id}
        className="bg-[#faf7f2] border border-gray-200 p-4"
      >
        {/* Image */}
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-[320px] object-cover mb-6"
        />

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
      </div>
    ))}
  </div>

</div>


{/* FRP PLANTERS SECTION */}
<div className="mt-28 max-w-7xl">

  {/* Heading + Sort */}
  <div className="flex justify-between items-center mb-12">
    <h2 className="text-3xl md:text-4xl font-serif">
      FRP Planters
    </h2>

    <div className="flex items-center gap-2 text-sm text-gray-700">
      <span>Sort by</span>
      <select className="bg-transparent outline-none cursor-pointer">
        <option>Featured</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
      </select>
    </div>
  </div>

  {/* Products Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
    {frpProducts.map((item) => (
      <div
        key={item.id}
        className="bg-[#faf7f2] border border-gray-200 p-4 relative group"
      >
        {/* Image */}
        <div className="overflow-hidden mb-6">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-[320px] object-cover transition-transform duration-300 group-hover:scale-105"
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

        {/* Hover Icons (optional) */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition">
          <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">👁</button>
          <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">♡</button>
          <button className="w-9 h-9 rounded-full border bg-white flex items-center justify-center">⇄</button>
        </div>

      </div>
    ))}
  </div>
</div>



    </div>

    
  );
}
