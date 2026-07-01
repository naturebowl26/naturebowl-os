"use client";

import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    totalPrice,
    totalItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    isCartOpen,
    setCartOpen,
  } = useCart();

  const whatsappNumber = "60198869631";

  const message =
    "Hello Nature Bowl!%0A%0AI would like to order:%0A%0A" +
    cart
      .map(
        (item) =>
          `${item.quantity} x ${item.food} - RM${item.price * item.quantity}`
      )
      .join("%0A") +
    `%0A%0ATotal : RM${totalPrice}`;

  return (
    <>
      {/* Dark Background */}
      {isCartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-[380px] bg-white shadow-2xl z-50 transition-all duration-300

        ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold text-green-700">
            🛒 Shopping Cart
          </h2>

          <button
            onClick={() => setCartOpen(false)}
            className="text-2xl"
          >
            ✕
          </button>

        </div>

        {/* Empty */}
        {cart.length === 0 && (
          <div className="text-center mt-20 text-gray-400">
            Cart is Empty
          </div>
        )}

        {/* Items */}
        <div className="p-5 space-y-5 overflow-y-auto h-[65vh]">

          {cart.map((item) => (

            <div
              key={item.id}
              className="border rounded-xl p-4"
            >

              <div className="flex justify-between">

                <div>

                  <h3 className="font-bold">
                    {item.food}
                  </h3>

                  <p className="text-green-700 font-semibold">
                    RM{item.price}
                  </p>

                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  🗑️
                </button>

              </div>

              <div className="flex items-center gap-3 mt-4">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="bg-gray-200 w-8 h-8 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="bg-green-600 text-white w-8 h-8 rounded"
                >
                  +
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom */}
        <div className="absolute bottom-0 left-0 w-full border-t p-6 bg-white">

          <div className="flex justify-between mb-4">

            <span>Total ({totalItems})</span>

            <span className="font-bold text-2xl text-green-700">
              RM{totalPrice}
            </span>

          </div>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            target="_blank"
            className="block text-center bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold"
          >
            Checkout via WhatsApp
          </a>

        </div>

      </div>
    </>
  );
}