// src/components/Header.jsx
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "خانه", href: "#" },
    { name: "محصولات", href: "#" },
    { name: "درباره ما", href: "#" },
    { name: "تماس با ما", href: "#" },
  ];

  return (
    <header className="bg-green-100 font-sans p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">فروشگاه امیر</h1>

        {/* منو دسکتاپ */}
        <nav className="hidden md:flex space-x-6 text-lg">
          {menuItems.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-green-700 transition">
              {item.name}
            </a>
          ))}
        </nav>

        {/* منوی موبایل */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-2xl focus:outline-none">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* منوی موبایل بازشو با انیمیشن */}
      <div
        className={`md:hidden mt-2 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="bg-green-100 shadow-md rounded-lg p-4 flex flex-col space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-lg font-medium hover:text-green-700 transition"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}