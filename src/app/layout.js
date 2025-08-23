import "./globals.css";
import { CartProvider } from "./components/CartContext";
import Layout from "./components/Layout";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Layout>{children}</Layout>
        </CartProvider>
      </body>
    </html>
  );
}
