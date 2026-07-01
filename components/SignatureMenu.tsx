"use client";

import { signatureMenu } from "../data/signatureMenu";
import { useCart } from "../context/CartContext";

export default function SignatureMenu() {
  const { addToCart } = useCart();

  return (
    <section
      id="signature"
      className="py-20 bg-gradient-to-b from-white to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <p className="text-green-600 font-semibold uppercase tracking-widest">
            Chef Recommendation
          </p>

          <h2 className="text-5xl font-extrabold text-green-700 mt-3">
            ⭐ Signature Menu
          </h2>

          <p className="text-gray-500 mt-4">
            Homemade recipes prepared fresh every day.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {signatureMenu.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">

                <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                  {item.badge}
                </span>

                <h3 className="text-2xl font-bold text-green-700">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.chinese}
                </p>

                <div className="text-yellow-500 mt-3">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="text-gray-600 mt-4">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-8">

                  <span className="text-3xl font-bold text-green-700">
                    RM{item.price}
                  </span>

                  <button
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        food: item.name,
                        price: item.price,
                        quantity: 1,
                      })
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold"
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