import { Link } from "react-router-dom";
import dining1 from "../../assets/Furniture/dining1.avif";
import dining2 from "../../assets/Furniture/dining2.avif";
import dining3 from "../../assets/Furniture/dining3.avif";
import dining4 from "../../assets/Furniture/dining4.avif";
import dining5 from "../../assets/Furniture/dining5.avif";
import dining6 from "../../assets/Furniture/dining6.avif";
import dining7 from "../../assets/Furniture/dining7.avif";

export default function Dining() {
  const categories = [
    { name: "Barstools", image: dining1 },
    { name: "Bar Units", image: dining2 },
    { name: "Benches", image: dining3 },
    { name: "Bar Units", image: dining4 },
    { name: "Benches", image: dining5 },
    { name: "Dining Chairs", image: dining6 },
    { name: "Dining Tables", image: dining7 },
    { name: "Dining Sets", image: dining6 },
    { name: "Cabinets", image: dining5},
  ];

  return (
    <div className="px-12 py-10 bg-[#faf7f2] min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:underline">Home</Link> &gt; Dining
      </p>

      {/* Page Title */}
      <h1 className="text-4xl font-serif mb-12">Bar Units</h1>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-6 mb-16">
        {categories.map((cat, index) => (
          <div key={index} className="text-center cursor-pointer">
            <div className="bg-white p-4 mb-3 flex items-center justify-center">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-28 object-contain"
              />
            </div>
            <p className="text-sm font-medium">{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Sort */}
      <div className="flex items-center mb-10">
        <span className="mr-2 text-sm">Sort by</span>
        <select className="border-b bg-transparent text-sm outline-none">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Bar Units Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product 1 */}
        <div className="bg-[#fdfaf5] border p-6">
          <div className="relative bg-white p-6 mb-6">
            <img
              src={dining1}
              alt="Monique Bar Cart"
              className="w-full h-[420px] object-contain"
            />

            <div className="absolute bottom-4 right-4 flex flex-col gap-3">
              <button className="w-9 h-9 rounded-full border bg-white">👁</button>
              <button className="w-9 h-9 rounded-full border bg-white">♡</button>
              <button className="w-9 h-9 rounded-full border bg-white">⇄</button>
            </div>
          </div>

          <h3 className="font-serif text-lg mb-2">
            Monique Bar Cart
          </h3>

          <div className="text-sm">
            <span className="line-through text-gray-400 mr-2">
              ₹ 26,250
            </span>
            <span className="font-semibold">
              ₹ 20,999
            </span>
          </div>
        </div>

        {/* Product 2 */}
        <div className="bg-[#fdfaf5] border p-6">
          <div className="relative bg-white p-6 mb-6">
            <img
              src={dining2}
              alt="Amara Trolley"
              className="w-full h-[420px] object-contain"
            />

            <div className="absolute bottom-4 right-4 flex flex-col gap-3">
              <button className="w-9 h-9 rounded-full border bg-white">👁</button>
              <button className="w-9 h-9 rounded-full border bg-white">♡</button>
              <button className="w-9 h-9 rounded-full border bg-white">⇄</button>
            </div>
          </div>

          <h3 className="font-serif text-lg mb-2">
            Amara Trolley
          </h3>

          <div className="text-sm">
            <span className="line-through text-gray-400 mr-2">
              ₹ 29,995
            </span>
            <span className="font-semibold">
              ₹ 22,995
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
