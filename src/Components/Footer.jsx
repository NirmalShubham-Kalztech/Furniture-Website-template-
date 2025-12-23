import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f1ddb1] text-[#1f3d3a] px-8 md:px-16 py-14">
      
      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>Our Story</li>
            <li>Contact Us</li>
            <li>Careers</li>
            <li>In the News</li>
            <li>F&amp;B Portfolio</li>
            <li>Partner With Us</li>
            <li>Blogs</li>
            <li>Terms of Service</li>
            <li>Refund Policy</li>
          </ul>
        </div>

        {/* Policy */}
        <div>
          <h3 className="font-semibold mb-4">Policy</h3>
          <ul className="space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>Shipping Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold mb-4">Follow us</h3>
          <div className="flex gap-4">
            <span className="w-10 h-10 rounded-full bg-[#d8c49a] flex items-center justify-center cursor-pointer">
              <FaFacebookF />
            </span>
            <span className="w-10 h-10 rounded-full bg-[#d8c49a] flex items-center justify-center cursor-pointer">
              <FaInstagram />
            </span>
          </div>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="font-semibold mb-4">Contact Us</h3>
          <p className="text-sm leading-6">
            <span className="font-semibold">Address:</span><br />
            No. 117, 2nd Cross, 4th Main,<br />
            HAL 3rd Stage, Bangalore – 560075.
          </p>

          <p className="text-sm mt-4">
            <span className="font-semibold">Email:</span><br />
            <a href="mailto:hello@homecanvas.com" className="underline">
              hello@homecanvas.com
            </a>
          </p>

          <p className="text-sm mt-4">
            <span className="font-semibold">WhatsApp:</span><br />
            <a href="https://wa.me/919591736665" className="underline">
              +91 95917 36665
            </a>
          </p>
        </div>

        {/* Visit Us (Map) */}
        <div className="flex justify-center">
          <div className="w-40 h-40 rounded-full overflow-hidden">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=HAL%203rd%20Stage%20Bangalore&output=embed"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>

      {/* COLLECTION LINKS */}
      <div className="border-t border-[#cdbb8c] mt-12 pt-10 grid grid-cols-2 md:grid-cols-5 gap-6 text-sm">
        <div className="space-y-1">
          <p>Art Prints</p>
          <p>Chandigarh Collection</p>
          <p>Floor Lamps</p>
          <p>The Bali Collection</p>
          <p>Popsicle Collection</p>
          <p>Thonet Collection</p>
          <p>Riviera Collection</p>
        </div>

        <div className="space-y-1">
          <p>Cafe Collection</p>
          <p>Dining Chairs</p>
          <p>Lighting</p>
          <p>Office Chairs</p>
          <p>Sierra Collection</p>
          <p>Wall Lamps</p>
        </div>

        <div className="space-y-1">
          <p>Cane Collection</p>
          <p>Ellis Collection</p>
          <p>Loom Collection</p>
          <p>Outdoor Collection</p>
          <p>Stool/Side Tables</p>
          <p>Nordic Collection</p>
        </div>

        <div className="space-y-1">
          <p>Ceiling/Pendant Lamps</p>
          <p>Flash Sale</p>
          <p>Lounge Collection</p>
          <p>Planters</p>
          <p>Study Tables</p>
          <p>Regalia Collection</p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mt-10 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>Copyright © 2025 Home Canvas.</p>
        <p>Powered by Shopify</p>
      </div>

      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/919591736665"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white text-2xl shadow-lg"
      >
        <FaWhatsapp />
      </a>
    </footer>
  );
}
