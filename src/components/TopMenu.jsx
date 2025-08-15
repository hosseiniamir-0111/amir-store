import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function TopMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="bg-blue-600 text-white p-4 flex items-center justify-between relative">
      <h1 className="text-lg font-bold">فروشگاه امیر</h1>

      {/* منوی دسکتاپ */}
      <nav className="hidden md:flex gap-6">
        <a
          href="#"
          className="hover:underline hover:text-yellow-300 transition duration-300"
          onClick={handleLinkClick}
        >
          خانه
        </a>
        <a
          href="#"
          className="hover:underline hover:text-yellow-300 transition duration-300"
          onClick={handleLinkClick}
        >
          درباره ما
        </a>
        <a
          href="#"
          className="hover:underline hover:text-yellow-300 transition duration-300"
          onClick={handleLinkClick}
        >
          تماس
        </a>
      </nav>

      {/* دکمه منوی موبایل */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="text-2xl md:hidden focus:outline-none"
        aria-label="Toggle menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* منوی موبایل با انیمیشن */}
      <div
        className={`absolute top-full right-0 w-48 bg-white text-black shadow-lg rounded-b-lg md:hidden z-50
          origin-top transform transition-transform duration-300 ease-in-out
          ${menuOpen ? 'scale-y-100' : 'scale-y-0'}`}
        style={{ transformOrigin: 'top' }}
      >
        <ul className="flex flex-col p-2">
          <li
            className="p-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300"
            onClick={handleLinkClick}
          >
            خانه
          </li>
          <li
            className="p-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300"
            onClick={handleLinkClick}
          >
            درباره ما
          </li>
          <li
            className="p-2 hover:bg-gray-100 cursor-pointer transition-colors duration-300"
            onClick={handleLinkClick}
          >
            تماس
          </li>
        </ul>
      </div>
    </header>
  );
}