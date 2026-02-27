"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO + NAME */}
        <div className="flex items-center gap-3">
          {/* Replace with your real logo */}
          <img
  src="/logo_transparent.png"
  alt="Mum’s Care Services Logo"
  className="w-23 h-23 object-contain"
/>


          <h1 className="text-xl font-bold text-gray-900">
            Dorcas Health and Care
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li>
            <a href="#about" className="hover:text-green-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-green-600 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#why" className="hover:text-green-600 transition">
              Why Choose Us
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Contact Us
            </a>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-gray-700 text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <ul className="md:hidden bg-white px-6 pb-4 space-y-4 text-gray-700 font-medium shadow">
          <li>
            <a href="#about" className="block hover:text-green-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="block hover:text-green-600 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#why" className="block hover:text-green-600 transition">
              Why Choose Us
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Contact Us
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
