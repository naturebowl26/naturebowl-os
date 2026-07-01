"use client";

import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems, setCartOpen } = useCart();

  return (
    <nav className="sticky top-0 z-30 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-4">

          <img
            src="/logo/logo.jpeg"
            alt="Nature Bowl"
            className="w-14 h-14 rounded-full shadow"
          />

          <div>
            <h1 className="text-4xl font-bold text-green-700">
              Nature Bowl
            </h1>

            <p className="text-gray-500">
              Healthy Meals Everyday
            </p>
          </div>

        </div>

        {/* Menu */}
        <div className="hidden lg:flex gap-10 text-lg">

          <a href="#">Home</a>

          <a href="#weekly">Weekly Menu</a>

          <a href="#signature">Signature</a>

          <a href="#drinks">Drinks</a>

          <a href="#contact">Contact</a>

        </div>

        {/* Cart Button */}
        <button
          onClick={() => setCartOpen(true)}
          className="relative bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold"
        >
          🛒 Cart

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">
              {totalItems}
            </span>
          )}

        </button>

      </div>
    </nav>
  );
}