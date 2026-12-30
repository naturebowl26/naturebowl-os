"use client";

import { useCart } from "../context/CartContext";

export default function Drinks() {
  const { addToCart } = useCart();
  const drinks = [
    {
      name: "Lemon Pandan Selasih",
      chinese: "香兰柠檬罗勒籽",
      price: "5",
      icon: "🍋",
    },
    {
      name: "Lemon Puddina Selasih",
      chinese: "薄荷柠檬罗勒籽",
      price: "5",
      icon: "🌿",
    },
    {
      name: "Iced Nescafe C",
      chinese: "冰雀巢咖啡C",
      price: "5",
      icon: "☕",
    },
    {
      name: "Red Bean Red Date",
      chinese: "红豆红枣汤",
      price: "7",
      icon: "🥣",
    },
    {
      name: "Green Bean Lily Bulb",
      chinese: "绿豆百合糖水",
      price: "7",
      icon: "🫘",
    },
  ];

  return (
    <section
      id="drinks"
      className="bg-green-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <p className="text-green-600 font-semibold uppercase tracking-widest">
            Refreshing Drinks
          </p>

          <h2 className="text-5xl font-bold text-green-700 mt-4">
            Drinks Menu
          </h2>

          <p className="text-gray-500 mt-4">
            Freshly prepared everyday.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {drinks.map((drink, index) => (

            <div
              key={201 + index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
            >

              <div className="text-6xl mb-5">
                {drink.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {drink.name}
              </h3>

              <p className="text-gray-500 mt-2">
                {drink.chinese}
              </p>

              <div className="flex justify-between items-center mt-8">

                <span className="text-3xl font-bold text-green-700">
                  RM{drink.price}
                </span>

                <button type="button" onClick={() => addToCart({ id: 201 + index, food: drink.name, price: Number(drink.price), quantity: 1 })} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl">
                  Order
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}