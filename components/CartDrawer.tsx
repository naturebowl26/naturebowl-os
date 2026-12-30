"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useCart } from "../context/CartContext";

const money = (value: number) => `RM${value.toFixed(2)}`;
const field = "mt-1 w-full rounded-lg border border-gray-300 p-3 text-base text-gray-900";

export default function CartDrawer() {
  const { cart, totalPrice, totalItems, increaseQty, decreaseQty, removeFromCart, isCartOpen, setCartOpen } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [fulfilment, setFulfilment] = useState<"Pickup" | "Delivery">("Pickup");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [requestedTime, setRequestedTime] = useState("");
  const [remarks, setRemarks] = useState("");

  useEffect(() => {
    if (!isCartOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isCartOpen, setCartOpen]);

  function close() {
    setCheckout(false);
    setCartOpen(false);
  }

  function sendOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length || !name.trim() || !phone.trim() || (fulfilment === "Delivery" && !address.trim())) return;
    const message = [
      "Hello Nature Bowl! I would like to order:",
      "",
      ...cart.map(item => `${item.quantity} x ${item.food} - ${money(item.price * item.quantity)}`),
      "",
      `Subtotal: ${money(totalPrice)}`,
      `Fulfilment: ${fulfilment}`,
      fulfilment === "Delivery" ? "Delivery fee and final total: To be confirmed" : `Total: ${money(totalPrice)}`,
      `Customer: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      ...(fulfilment === "Delivery" ? [`Address: ${address.trim()}`] : []),
      `Requested date/time: ${requestedTime.trim() || "To be confirmed"}`,
      `Remarks: ${remarks.trim() || "None"}`,
      "Please confirm availability, final amount and bank transfer details."
    ].join("\n");
    window.location.assign(`https://wa.me/60198869631?text=${encodeURIComponent(message)}`);
  }

  if (!isCartOpen) return null;

  return (
    <>
      <div onClick={close} className="fixed inset-0 z-40 bg-black/40" aria-hidden="true" />
      <aside role="dialog" aria-label={checkout ? "Checkout" : "Shopping Cart"} className="fixed right-0 top-0 z-50 flex h-screen h-dvh w-full max-w-md flex-col bg-white text-gray-900 shadow-2xl">
        <header className="flex shrink-0 items-center justify-between border-b p-4">
          <h2 className="text-xl font-bold text-green-700">{checkout ? "Checkout" : "Shopping Cart"} ({totalItems})</h2>
          <button type="button" onClick={close} aria-label="Close cart" className="h-11 w-11 rounded-lg text-2xl">×</button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          {cart.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p>Your cart is empty.</p>
              <button type="button" onClick={close} className="mt-4 font-semibold text-green-700">Continue shopping</button>
            </div>
          ) : checkout ? (
            <form id="nature-bowl-checkout" onSubmit={sendOrder} className="space-y-4">
              <button type="button" onClick={() => setCheckout(false)} className="font-semibold text-green-700">← Back to cart</button>
              <label className="block text-sm font-medium">Customer name<input required autoComplete="name" value={name} onChange={e => setName(e.target.value)} className={field} maxLength={100} /></label>
              <label className="block text-sm font-medium">Phone number<input required type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} className={field} maxLength={30} /></label>
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium">Pickup or delivery</legend>
                <div className="flex gap-4">
                  {(["Pickup", "Delivery"] as const).map(option => (
                    <label key={option} className="flex flex-1 items-center gap-2 rounded-lg border p-3">
                      <input type="radio" name="fulfilment" checked={fulfilment === option} onChange={() => setFulfilment(option)} />{option}
                    </label>
                  ))}
                </div>
              </fieldset>
              {fulfilment === "Delivery" && <label className="block text-sm font-medium">Delivery address<textarea required autoComplete="street-address" value={address} onChange={e => setAddress(e.target.value)} className={field} rows={3} maxLength={500} /></label>}
              <label className="block text-sm font-medium">Preferred date &amp; time (optional)<input value={requestedTime} onChange={e => setRequestedTime(e.target.value)} placeholder="e.g. Friday, 12:30 PM" className={field} maxLength={100} /></label>
              <label className="block text-sm font-medium">Remarks (optional)<textarea value={remarks} onChange={e => setRemarks(e.target.value)} className={field} rows={3} maxLength={500} /></label>
              <div className="rounded-xl bg-green-50 p-4 text-sm">
                <h3 className="mb-2 font-bold">Order summary</h3>
                {cart.map(item => <div key={item.id} className="flex justify-between gap-3 py-1"><span>{item.quantity} × {item.food}</span><span className="shrink-0">{money(item.price * item.quantity)}</span></div>)}
                <p className="mt-3 text-gray-700">Send your message in WhatsApp. Our team will confirm availability, final amount and bank transfer instructions before payment.</p>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {cart.map(item => (
                <article key={item.id} className="rounded-xl border p-4">
                  <div className="flex justify-between gap-3">
                    <div><h3 className="font-bold">{item.food}</h3><p className="text-sm text-gray-600">{money(item.price)} each</p></div>
                    <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.food}`} className="text-sm text-red-700">Remove</button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => decreaseQty(item.id)} aria-label={`Decrease ${item.food}`} className="h-11 w-11 rounded-lg bg-gray-100">−</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => increaseQty(item.id)} aria-label={`Increase ${item.food}`} className="h-11 w-11 rounded-lg bg-green-700 text-white">+</button>
                    </div>
                    <strong className="text-green-700">{money(item.price * item.quantity)}</strong>
                  </div>
                </article>
              ))}
              <button type="button" onClick={() => cart.forEach(item => removeFromCart(item.id))} className="text-sm text-red-700">Clear cart</button>
            </div>
          )}
        </div>
        <footer className="shrink-0 border-t bg-white px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
          <div className="mb-2 flex items-center justify-between"><span>Subtotal ({totalItems})</span><strong className="text-xl text-green-700">{money(totalPrice)}</strong></div>
          {checkout && fulfilment === "Delivery" && <p className="mb-2 text-sm text-gray-600">Delivery fee and final total to be confirmed.</p>}
          {checkout && fulfilment === "Pickup" && <p className="mb-2 text-sm">Total: {money(totalPrice)}</p>}
          {checkout && cart.length > 0 ? (
            <button type="submit" form="nature-bowl-checkout" className="w-full rounded-xl bg-green-700 py-3 font-bold text-white">Continue to WhatsApp</button>
          ) : (
            <button type="button" disabled={!cart.length} onClick={() => setCheckout(true)} className="w-full rounded-xl bg-green-700 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-gray-300">Checkout</button>
          )}
        </footer>
      </aside>
    </>
  );
}
