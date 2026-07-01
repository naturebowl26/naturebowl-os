"use client";

import { weeklyMenu } from "../data/weeklyMenu";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import SearchBar from "./SearchBar";

export default function WeeklyMenu() {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");

const filteredMenu = weeklyMenu.filter((item) => {
  const keyword = search.toLowerCase();

  return (
    item.food.toLowerCase().includes(keyword) ||
    item.chineseFood.includes(search) ||
    item.day.toLowerCase().includes(keyword)
  );
});

  return (
    <section id="weekly" className="py-20 bg-white">
    
     <SearchBar
  search={search}
  setSearch={setSearch}
/>   
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-green-700 mb-14">
          Weekly Menu
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {filteredMenu.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col"
            >

              {/* Food Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.food}
                  className="w-full h-64 object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-1">

                {/* Day */}
                <h3 className="text-3xl font-bold text-green-700">
                  {item.day}
                </h3>

                <p className="text-gray-400 text-sm mb-3">
                  {item.chinese}
                </p>

                {/* Food */}
                <h4 className="text-2xl font-bold">
                  {item.food}
                </h4>

                <p className="text-gray-500 mb-5">
                  {item.chineseFood}
                </p>

                {/* Side Dishes */}
                <ul className="space-y-2 mb-8">
                  {item.sides.map((side, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      🥗 {side}
                    </li>
                  ))}
                </ul>

                {/* Bottom */}
                <div className="mt-auto flex justify-between items-center">

                  <span className="text-4xl font-bold text-green-700">
                    RM{item.price}
                  </span>

                  <button
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        food: item.food,
                        price: item.price,
                        quantity: 1,
                      })
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}