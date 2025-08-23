"use client";
import React from "react";
import { useCart } from "./CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="border rounded p-4 flex flex-col shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain mb-4"
      />
      <h2 className="font-semibold mb-2 text-sm md:text-base truncate">{product.title}</h2>
      <p className="text-lg font-bold mb-2">${product.price.toFixed(2)}</p>
      <button
        className="mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        onClick={() => addItem(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
