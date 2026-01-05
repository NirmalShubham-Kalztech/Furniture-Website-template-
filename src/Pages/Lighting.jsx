import { Link } from "react-router-dom";
import lighting1 from "../assets/Lighting/Chandeliers1.webp";
import lighting2 from "../assets/Lighting/Chandeliers2.webp";
import lighting3 from "../assets/Lighting/Chandeliers3.webp";
import lighting4 from "../assets/Lighting/Chandeliers4.webp";

export default function Lighting() {
  const chandeliers = [
    {
      id: 1,
      name: "Cupola Pendant Lamp",
      image: lighting1,
      oldPrice: "₹ 19,499 – ₹ 54,249",
      price: "₹ 15,599 – ₹ 43,399",
    },
    {
      id: 2,
      name: "Prism Victorian Pendant Lamp",
      image: lighting2,
      oldPrice: "₹ 41,244",
      price: "₹ 26,395",
      badgeLeft: "Ready to Ship",
      badgeRight: "Clearance Sale",
    },
    {
      id: 3,
      name: "Rattan Donut Pendant Lampshade",
      image: lighting3,
      oldPrice: "₹ 33,750",
      price: "₹ 27,000",
    },
    {
      id: 4,
      name: "Cora Chandelier",
      image: lighting4,
      oldPrice: "₹ 18,749",
      price: "₹ 14,999",
    },
  ];

  const floorLamps = [
    {
      id: 1,
      name: "Ori Floor Lamp",
      image: lighting1,
      oldPrice: "₹ 7,499",
      price: "₹ 5,999",
      badgeLeft: "Ready to Ship",
      color: "black",
    },
    {
      id: 2,
      name: "Rhea Floor Lamp",
      image: lighting2,
      oldPrice: "₹ 12,380",
      price: "₹ 9,899",
    },
    {
      id: 3,
      name: "Reef Floor Lamp",
      image: lighting3,
      oldPrice: "₹ 14,999",
      price: "₹ 11,999",
    },
    {
      id: 4,
      name: "Perisi Floor Lamp, Large",
      image: lighting4,
      oldPrice: "₹ 31,750",
      price: "₹ 25,400",
    },
  ];

  return (
    <div className="px-12 py-10 bg-[#faf7f2] min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:underline">Home</Link> &gt; Lighting
      </p>

      {/* ================= CHANDELIERS ================= */}
      <h1 className="text-4xl font-serif mb-10">Chandeliers</h1>

      <div className="flex items-center mb-10">
        <span className="mr-2 text-sm">Sort by</span>
        <select className="border-b bg-transparent text-sm outline-none">
          <option>Best selling</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        {chandeliers.map((item) => (
          <div key={item.id} className="bg-[#fdfaf5] border p-4">

            <div className="relative bg-white p-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[260px] object-contain"
              />

              {item.badgeLeft && (
                <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-2 py-1">
                  {item.badgeLeft}
                </span>
              )}
              {item.badgeRight && (
                <span className="absolute top-3 right-3 bg-red-400 text-white text-xs px-2 py-1">
                  {item.badgeRight}
                </span>
              )}

              <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                <button className="w-9 h-9 rounded-full border bg-white">👁</button>
                <button className="w-9 h-9 rounded-full border bg-white">♡</button>
                <button className="w-9 h-9 rounded-full border bg-white">⇄</button>
              </div>
            </div>

            <h3 className="font-serif text-lg mb-2">{item.name}</h3>
            <p className="text-sm line-through text-gray-400">{item.oldPrice}</p>
            <p className="text-sm font-semibold">{item.price}</p>
          </div>
        ))}
      </div>

      {/* ================= FLOOR LAMPS ================= */}
      <h1 className="text-4xl font-serif mb-10">Floor Lamps</h1>

      <div className="flex items-center mb-10">
        <span className="mr-2 text-sm">Sort by</span>
        <select className="border-b bg-transparent text-sm outline-none">
          <option>Featured</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {floorLamps.map((item) => (
          <div key={item.id} className="bg-[#fdfaf5] border p-4">

            <div className="relative bg-white p-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[280px] object-cover"
              />

              {item.badgeLeft && (
                <span className="absolute top-3 left-3 bg-[#7ea76f] text-white text-xs px-2 py-1">
                  {item.badgeLeft}
                </span>
              )}

              <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                <button className="w-9 h-9 rounded-full border bg-white">👁</button>
                <button className="w-9 h-9 rounded-full border bg-white">♡</button>
                <button className="w-9 h-9 rounded-full border bg-white">⇄</button>
              </div>
            </div>

            {item.color && (
              <div className="w-4 h-4 rounded-full bg-black mb-3"></div>
            )}

            <h3 className="font-serif text-lg mb-2">{item.name}</h3>
            <p className="text-sm line-through text-gray-400">{item.oldPrice}</p>
            <p className="text-sm font-semibold">{item.price}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
