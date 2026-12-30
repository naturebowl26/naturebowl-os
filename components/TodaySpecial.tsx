"use client";

import { useCart } from "../context/CartContext";
import { weeklyMenu } from "../data/weeklyMenu";

export default function TodaySpecial() {
  const { addToCart } = useCart();
  const meal = weeklyMenu.find(item => item.id === 4);
  return (
    <section
      id="featured"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <p className="text-green-600 font-semibold uppercase tracking-widest">
            Chef Recommendation
          </p>

          <h2 className="text-5xl font-bold text-green-700 mt-4">
            Featured Meal
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Freshly prepared every morning with premium ingredients.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <img
              src="/images/foods/thursday.jpg"
              alt="Butter Chicken"
              className="w-full rounded-[35px] shadow-2xl hover:scale-105 transition duration-500"
            />

          </div>

          {/* Right */}

          <div>

            <span className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold mb-6">
              Thursday Menu
            </span>

            <h3 className="text-5xl font-bold text-green-700">
              Butter Chicken
            </h3>

            <p className="text-xl text-gray-500 mt-2">
              奶油鸡
            </p>

            <p className="mt-8 text-lg text-gray-600 leading-8">
              Our signature Butter Chicken is cooked with fresh herbs,
              creamy sauce and tender chicken served together with
              healthy side dishes.
            </p>

            <div className="mt-10 flex items-center gap-6">

              <span className="text-5xl font-bold text-green-700">
                RM10
              </span>

              <button type="button" disabled={!meal} onClick={() => meal && addToCart({ id: meal.id, food: meal.food, price: meal.price, quantity: 1 })} className="bg-green-600 hover:bg-green-700 hover:scale-105 transition duration-300 text-white px-8 py-4 rounded-xl text-lg font-semibold">
                Order Now
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}