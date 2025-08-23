"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("all");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
        const catRes = await fetch("https://fakestoreapi.com/products/categories");
        const catData = await catRes.json();
        setCategories(catData);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCat === "all"
      ? products
      : products.filter((product) => product.category === selectedCat);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="mb-6 flex items-center space-x-4">
        <label htmlFor="category" className="font-semibold">
          Filter by Category:
        </label>
        <select
          name="category"
          id="category"
          className="border border-gray-300 rounded p-1"
          onChange={(e) => setSelectedCat(e.target.value)}
          value={selectedCat}
        >
          <option value="all">All</option>
          {categories.map((cat) => (
            <option key={cat} value={cat} className="text-blue-300">
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </div>
  );
}
