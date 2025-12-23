import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import heroImage from '../assets/Home/hero.png';
import decorImg from '../assets/Home/decor.jpg';
import gardenImg from '../assets/Home/garden.jpg';
import lightingImg from '../assets/Home/lighting.jpg';
import furnitureImg from '../assets/Home/furniture.jpg';
import baliimg from '../assets/Home/bali.jpg';
import popsicleimg from '../assets/Home/popsicle.jpg';
import cafeimg from '../assets/Home/cafe.jpg';
import chandigarhimg from '../assets/Home/chandigarh.jpg';
import shoplookimg from '../assets/Home/shop-look.jpg';
import architecture from '../assets/Home/architecture.jpg';
import bazaar from '../assets/Home/bazaar.jpg';
import elle from '../assets/Home/elle.jpg';
import forbes from '../assets/Home/forbes.jpg';
import madeToOrderImg from '../assets/Home/madeToOrder.jpg';




export default function Home() {
  return (
    <>
      

      {/* HERO SECTION */}
<section className="relative w-full h-[85vh] flex items-center bg-[#f7f1e6] overflow-hidden">

  {/* LEFT IMAGE */}
  <div className="w-[65%] h-full">
    <img
      src= {heroImage}   // 👉 image path change kar
      alt="Home Canvas Hero"
      className="w-full h-full object-cover"
    />
  </div>

  {/* RIGHT CONTENT */}
  <div className="w-[35%] h-full flex items-center px-16">
    <div>
      <h1 className="text-5xl font-serif text-[#7a4a2e] leading-tight">
        Thoughtful Design,
        <br />
        Joyful Living
      </h1>

      {/* Decorative underline */}
      <div className="mt-4">
        <svg width="180" height="20" viewBox="0 0 180 20">
          <path
            d="M5 10 C40 25, 120 -5, 175 10"
            stroke="#7a4a2e"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <button className="mt-10 px-10 py-3 border border-[#7a4a2e] text-[#7a4a2e] font-serif hover:bg-[#7a4a2e] hover:text-white transition">
        Explore
      </button>
    </div>
  </div>

  {/* WHATSAPP FLOAT */}
  <a
    href="https://wa.me/919591736665"
    className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg"
  >
    🟢
  </a>
</section>
        {/* THOUGHTFUL DESIGN TEXT SECTION */}
<section className="w-full bg-[#fbf7ef] py-28 px-4 flex justify-center">
  <div className="max-w-3xl text-center font-serif text-[#2f2f2f]">
    
    <h2 className="text-4xl md:text-5xl italic mb-10">
      Thoughtful Design, Joyful Living.
    </h2>

    {/* dotted line */}
    <div className="flex justify-center mb-10">
      <span className="w-24 border-t border-dashed border-gray-400"></span>
    </div>

    <p className="text-xl italic mb-6">
      For the curators of craftsmanship.
    </p>

    <p className="text-xl italic mb-6">
      For the connoisseurs of creativity.
    </p>

    <p className="text-xl italic">
      For the celebrators of stories.
    </p>
  </div>
</section>
 {/* SHOP BY CATEGORY */}
<section className="w-full bg-[#fbf7ef] py-24 px-10">
  
  {/* Heading */}
  <h2 className="text-center text-3xl md:text-4xl font-serif text-[#2f2f2f] mb-16">
    Shop By Category
  </h2>

  {/* Categories Grid */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-7xl mx-auto">

    {/* Category Card */}
    <div className="text-center">
      <div className="overflow-hidden">
        <img
          src={furnitureImg}
          alt="Furniture"
          className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
        />
      </div>
      <h3 className="mt-6 text-xl font-serif text-[#1f3d3a]">
        Furniture
      </h3>
    </div>

    <div className="text-center">
      <div className="overflow-hidden bg-[#9b8475] flex items-center justify-center h-[420px]">
        <img
          src={lightingImg}
          alt="Lighting"
          className="w-[65%] object-contain hover:scale-105 transition duration-500"
        />
      </div>
      <h3 className="mt-6 text-xl font-serif text-[#1f3d3a]">
        Lighting
      </h3>
    </div>

    <div className="text-center">
      <div className="overflow-hidden">
        <img
          src={decorImg}
          alt="Decor"
          className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
        />
      </div>
      <h3 className="mt-6 text-xl font-serif text-[#1f3d3a]">
        Decor
      </h3>
    </div>

    <div className="text-center">
      <div className="overflow-hidden">
        <img
          src={gardenImg}
          alt="Garden"
          className="w-full h-[420px] object-cover hover:scale-105 transition duration-500"
        />
      </div>
      <h3 className="mt-6 text-xl font-serif text-[#1f3d3a]">
        Garden
      </h3>
    </div>

  </div>
</section>
{/* OUR COLLECTIONS */}
<section className="w-full bg-[#fbf7ef] py-28 px-10">

  {/* Heading */}
  <h2 className="text-center text-3xl md:text-4xl font-serif text-[#2f2f2f] mb-20">
    Our Collections
  </h2>

  {/* Collections Grid */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">

    {/* Card 1 */}
    <div className="text-center">
      <img
        src={chandigarhimg}
        alt="Chandigarh Collection"
        className="w-full h-[360px] object-contain mx-auto"
      />
      <h3 className="mt-8 text-lg font-serif text-[#1f3d3a]">
        Chandigarh Collection
      </h3>
    </div>

    {/* Card 2 */}
    <div className="text-center">
      <img
        src={cafeimg}
        alt="Cafe Collection"
        className="w-full h-[360px] object-contain mx-auto"
      />
      <h3 className="mt-8 text-lg font-serif text-[#1f3d3a]">
        Cafe Collection
      </h3>
    </div>

    {/* Card 3 */}
    <div className="text-center">
      <img
        src={popsicleimg}
        alt="Popsicle Collection"
        className="w-full h-[360px] object-contain mx-auto"
      />
      <h3 className="mt-8 text-lg font-serif text-[#1f3d3a]">
        Popsicle Collection
      </h3>
    </div>

    {/* Card 4 */}
    <div className="text-center">
      <img
        src={baliimg}
        alt="The Bali Collection"
        className="w-full h-[360px] object-contain mx-auto"
      />
      <h3 className="mt-8 text-lg font-serif text-[#1f3d3a]">
        The Bali Collection
      </h3>
    </div>

  </div>

  {/* View All Button */}
  <div className="flex justify-center mt-20">
    <button className="px-10 py-4 bg-[#ead3a3] text-[#2f2f2f] font-serif hover:bg-[#e0c48a] transition">
      View All
    </button>
  </div>

</section>
{/* FEATURED IN + SHOP THE LOOK */}
<section className="w-full bg-[#fbf7ef] py-24 px-10">

  {/* Featured In */}
  <div className="text-center mb-20">
    <h4 className="text-xl font-serif text-[#2f2f2f] mb-10">
      Featured In
    </h4>

    <div className="flex justify-center items-center gap-16 flex-wrap">
      <img src={elle} alt="Elle Decor" className="h-10 object-contain" />
      <img src={forbes} alt="Forbes" className="h-10 object-contain" />
      <img src={bazaar} alt="Bazaar" className="h-10 object-contain" />
      <img src={architecture} alt="Architecture + Design" className="h-10 object-contain" />
    </div>
  </div>

  {/* Main Section */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">

    {/* LEFT IMAGE WITH HOTSPOT */}
    <div className="relative">
      <img
        src={shoplookimg}
        alt="Shop The Look"
        className="w-full h-[600px] object-cover"
      />

      {/* Hotspot Dot */}
      <span className="absolute top-[45%] left-[42%] w-4 h-4 bg-white rounded-full shadow-lg cursor-pointer"></span>
    </div>

    {/* RIGHT CONTENT */}
    <div className="font-serif text-[#2f2f2f] flex flex-col justify-center">
      <h3 className="text-3xl mb-8">
        Shop the look
      </h3>

      <p className="text-base leading-relaxed max-w-md mb-10">
        Make every nook of your home a warm, inviting and comfortable
        space with our classic lounge chairs!
      </p>

      <button className="w-fit px-10 py-3 bg-[#ead3a3] text-[#2f2f2f] hover:bg-[#e0c48a] transition">
        Shop Now
      </button>
    </div>

  </div>

</section>
 {/* MADE TO ORDER SECTION */}
<section className="w-full bg-[#fbf7ef] py-28 px-10">
    {/* Bottom Title */}
  <h3 className="text-center text-4xl font-serif text-[#324d4a] mt-24">
    Made To Order
  </h3>

  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

    {/* LEFT – Illustration */}
    <div className="flex justify-center">
      <img
        src={madeToOrderImg}   // <-- illustration image
        alt="Made To Order"
        className="max-w-md w-full"
      />
    </div>

    {/* RIGHT – Content */}
    <div className="text-[#2f2f2f]">

      <p className="text-xl font-serif leading-relaxed mb-10">
        Dream it and we&apos;ll create it for you. Want the perfect coffee table
        or sofa, made <span className="italic">just for you</span>?
      </p>

      <p className="text-xl font-serif leading-relaxed mb-12">
        With custom design and detailed craftsmanship, we can craft a bespoke
        piece, exactly the way you want it.
      </p>

      <button className="bg-[#ead6a5] px-10 py-4 font-serif text-lg hover:bg-[#e2c98a] transition">
        Learn more
      </button>

    </div>

  </div>

 

</section>




    
    </>
  );
}
