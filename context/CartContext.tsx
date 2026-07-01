"use client";

import { createContext, useContext, useState } from "react";

export type CartItem = {
  id: number;
  food: string;
  price: number;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  totalItems: number;
  totalPrice: number;

  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextType>(
  {} as CartContextType
);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);

  function addToCart(item: CartItem) {
    setCart((prev) => {
      const exist = prev.find((x) => x.id === item.id);

      if (exist) {
        return prev.map((x) =>
          x.id === item.id
            ? {
                ...x,
                quantity: x.quantity + 1,
              }
            : x
        );
      }

      return [...prev, item];
    });

    setCartOpen(true);
  }

  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }

  function increaseQty(id: number) {
    setCart((prev) =>
      prev.map((x) =>
        x.id === id
          ? {
              ...x,
              quantity: x.quantity + 1,
            }
          : x
      )
    );
  }

  function decreaseQty(id: number) {
    setCart((prev) =>
      prev
        .map((x) =>
          x.id === id
            ? {
                ...x,
                quantity: x.quantity - 1,
              }
            : x
        )
        .filter((x) => x.quantity > 0)
    );
  }

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        totalItems,
        totalPrice,
        isCartOpen,
        setCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}