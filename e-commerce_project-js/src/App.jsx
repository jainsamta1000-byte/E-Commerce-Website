import { HomePage } from "./pages/home/Home-page";
import { CheckoutPage } from "./pages/Checkout/CheckoutPage";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { OrderPage } from "./pages/order/OrderPage";
import { ErrorPage } from "./pages/ErrorPage";
import { TrackingPage } from "./pages/TrackingPage";
import "./App.css";

function App() {

  const [cart, setCart] = useState([]);
  const loadCart = async () => {
        try {
          const response = await axios.get('/api/cart-items?expand=product');
          setCart(response.data);
        } catch (error) {
          console.error("Failed to fetch cart items:", error);
        }
      };
    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadCart();
    }, []);
      const [products, setProducts] = useState([]);
     useEffect(() => {
      (async () => {
        try {
          const response = await axios.get('/api/products');
          setProducts(response.data);
        } catch (error) {
          console.error("Failed to fetch products:", error);
        }
      })();
    }, []);
  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} loadCart={loadCart} products={products} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrderPage cart={cart} loadCart={loadCart} products={products}/>} />
      <Route path="track/:orderId/:productId" element={<TrackingPage cart={cart} loadCart={loadCart} />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}

export default App;
