import React from "react";
import heroImage from "../assets/Home/hero.png";
import decorImg from "../assets/Home/decor.jpg";
import gardenImg from "../assets/Home/garden.jpg";
import lightingImg from "../assets/Home/lighting.jpg";
import furnitureImg from "../assets/Home/furniture.jpg";
import baliimg from "../assets/Home/bali.jpg";
import popsicleimg from "../assets/Home/popsicle.jpg";
import cafeimg from "../assets/Home/cafe.jpg";
import chandigarhimg from "../assets/Home/chandigarh.jpg";
import shoplookimg from "../assets/Home/shop-look.jpg";
import architecture from "../assets/Home/architecture.jpg";
import bazaar from "../assets/Home/bazaar.jpg";
import elle from "../assets/Home/elle.jpg";
import forbes from "../assets/Home/forbes.jpg";
import madeToOrderImg from "../assets/Home/madeToOrder.jpg";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="w-full bg-[#f7f1e6] overflow-hidden">
        <div className="flex flex-col md:flex-row h-auto md:h-[85vh]">

          {/* IMAGE */}
          <div className="w-full md:w-[65%] h-[320px] md:h-full">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="w-full md:w-[35%] flex items-center px-6 md:px-16 py-12 md:py-0">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif text-[#7a4a2e] leading-tight">
                Thoughtful Design,
                <br />
                Joyful Living
              </h1>

              <div className="mt-4">
                <svg width="160" height="20">
                  <path
                    d="M5 10 C40 25, 120 -5, 155 10"
                    stroke="#7a4a2e"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>

              <button className="mt-8 px-8 py-3 border border-[#7a4a2e] text-[#7a4a2e] hover:bg-[#7a4a2e] hover:text-white transition">
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919591736665"
          className="fixed bottom-5 right-5 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl shadow-lg z-50"
        >
          🟢
        </a>
      </section>

      {/* THOUGHTFUL TEXT */}
      <section className="bg-[#fbf7ef] py-20 px-4 text-center font-serif">
        <h2 className="text-3xl md:text-5xl italic mb-8">
          Thoughtful Design, Joyful Living.
        </h2>

        <div className="flex justify-center mb-8">
          <span className="w-24 border-t border-dashed border-gray-400"></span>
        </div>

        <p className="text-lg md:text-xl italic mb-4">
          For the curators of craftsmanship.
        </p>
        <p className="text-lg md:text-xl italic mb-4">
          For the connoisseurs of creativity.
        </p>
        <p className="text-lg md:text-xl italic">
          For the celebrators of stories.
        </p>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-[#fbf7ef] py-20 px-4">
        <h2 className="text-center text-3xl md:text-4xl font-serif mb-14">
          Shop By Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {[furnitureImg, lightingImg, decorImg, gardenImg].map((img, i) => (
            <div key={i} className="text-center">
              <img
                src={img}
                alt="Category"
                className="w-full h-[280px] md:h-[420px] object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="bg-[#fbf7ef] py-20 px-4">
        <h2 className="text-center text-3xl md:text-4xl font-serif mb-16">
          Our Collections
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {[chandigarhimg, cafeimg, popsicleimg, baliimg].map((img, i) => (
            <div key={i} className="text-center">
              <img
                src={img}
                alt="Collection"
                className="w-full h-[260px] md:h-[360px] object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <button className="px-8 py-3 bg-[#ead3a3] hover:bg-[#e0c48a]">
            View All
          </button>
        </div>
      </section>

      {/* FEATURED IN */}
      <section className="bg-[#fbf7ef] py-20 px-4 text-center">
        <h4 className="text-xl font-serif mb-10">Featured In</h4>
        <div className="flex flex-wrap justify-center gap-10">
          {[elle, forbes, bazaar, architecture].map((img, i) => (
            <img key={i} src={img} className="h-8 object-contain" />
          ))}
        </div>
      </section>

      {/* SHOP THE LOOK */}
      <section className="bg-[#fbf7ef] py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <img
            src={shoplookimg}
            className="w-full h-[380px] md:h-[600px] object-cover"
          />

          <div>
            <h3 className="text-3xl font-serif mb-6">Shop the look</h3>
            <p className="mb-8 max-w-md">
              Make every nook of your home warm and inviting.
            </p>
            <button className="px-8 py-3 bg-[#ead3a3] hover:bg-[#e0c48a]">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* MADE TO ORDER */}
      <section className="bg-[#fbf7ef] py-20 px-4">
        <h3 className="text-center text-3xl md:text-4xl font-serif mb-14">
          Made To Order
        </h3>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <img src={madeToOrderImg} className="max-w-sm mx-auto" />

          <div>
            <p className="text-lg font-serif mb-6">
              Dream it and we’ll create it for you.
            </p>
            <p className="text-lg font-serif mb-8">
              Bespoke furniture crafted exactly the way you want.
            </p>
            <button className="px-8 py-3 bg-[#ead6a5] hover:bg-[#e2c98a]">
              Learn more
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
