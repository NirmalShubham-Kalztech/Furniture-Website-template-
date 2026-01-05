import { Link } from "react-router-dom";

// Decor Images
import decor1 from "../assets/Decor/decor1.avif";
import decor2 from "../assets/Decor/decor2.avif";
import decor3 from "../assets/Decor/decor3.avif";
import decor4 from "../assets/Decor/decor4.avif";
import decor5 from "../assets/Decor/decor5.avif";
import decor6 from "../assets/Decor/decor6.avif";
import decor7 from "../assets/Decor/decor7.avif";

// Home Decor Images
import home1 from "../assets/Decor/home1.avif";
import home2 from "../assets/Decor/home2.avif";
import home3 from "../assets/Decor/home3.avif";
import home4 from "../assets/Decor/home4.avif";
import home5 from "../assets/Decor/home5.avif";
import home6 from "../assets/Decor/home6.avif";
import home7 from "../assets/Decor/home7.avif";

export default function Decor() {
  const categories = [
    { name: "Barware", image: decor1 },
    { name: "Plates", image: decor2 },
    { name: "Mugs/Cups", image: decor3 },
    { name: "Bowls", image: decor4 },
    { name: "Trays & Stands", image: decor5 },
    { name: "Cheese Platter", image: decor6 },
    { name: "Jugs", image: decor7 },
  ];

  const homeDecor = [
    { name: "Wall Art", image: home1 },
    { name: "Candles / Incense", image: home2 },
    { name: "Vases", image: home3 },
    { name: "Desk Accessories", image: home4 },
    { name: "Mirrors", image: home5 },
    { name: "Shelves", image: home6 },
    { name: "Baskets", image: home7 },
  ];

  return (
    <div className="px-6 md:px-12 py-10 bg-[#faf7f2] min-h-screen">

      {/* Breadcrumb */}
      <p className="text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:underline">Home</Link>
        &nbsp;&gt;&nbsp; Decor
      </p>

      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-serif mb-12">
        Decor
      </h1>

      {/* Decor Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8">
        {categories.map((item, index) => (
          <div key={index} className="text-center cursor-pointer group">
            <div className="overflow-hidden mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[220px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="font-serif text-lg">
              {item.name}
            </h3>
          </div>
        ))}
      </div>

      {/* Home Decor Section */}
      <div className="mt-24">

        <h2 className="text-3xl md:text-4xl font-serif mb-12">
          Home Decor
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8">
          {homeDecor.map((item, index) => (
            <div key={index} className="text-center cursor-pointer group">
              <div className="overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[220px] object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-lg">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
