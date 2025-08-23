"use client";
import React from "react";
import { useCart } from "../components/CartContext";

export default function CartPage() {
  const { cartItems, removeItem, setQty, clearCart } = useCart();

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cartItems.length === 0)
    return <h2 className="text-xl font-semibold">Your cart is empty.</h2>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cart Summary</h1>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id} className="flex items-center border-b py-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-contain mr-4"
            />
            <div className="flex-grow">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
              <div className="mt-2 flex items-center space-x-2">
                <label htmlFor={`qty-${item.id}`}>Qty:</label>
                <input
                  id={`qty-${item.id}`}
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) => setQty(item.id, Number(e.target.value))}
                  className="border rounded w-16 p-1"
                />
              </div>
            </div>
            <button
              onClick={() => removeItem(item.id)}
              className="ml-4 bg-red-600 py-1 px-3 rounded text-white hover:bg-red-700"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-between items-center font-bold text-lg">
        <span>Total Price: ${totalPrice.toFixed(2)}</span>
        <button
          onClick={clearCart}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}
