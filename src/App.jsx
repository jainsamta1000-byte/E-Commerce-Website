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
    useEffect(() => {
      axios.get('/api/cart-items?expand=product')
        .then((response) => {
          setCart(response.data);
        });
    }, []);
  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrderPage cart={cart}/>} />
      <Route path="track" element={<TrackingPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}

export default App;
