"use client";
import Link from "next/link";
import { useCart } from "./CartContext";

export default function Layout({ children }) {
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div>
      <nav className="bg-blue-600 p-4 flex justify-between text-white">
        <Link href="/" className="font-bold text-lg">FakeStore</Link>
        <Link href="/cart" className="relative">
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
              {cartCount}
            </span>
          )}
        </Link>
      </nav>
      <main className="p-4 max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
