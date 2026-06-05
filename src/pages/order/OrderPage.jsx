import "./OrderPage.css";
import { Header } from "../../Components/Header";
import axios from "axios";
import { OrderGrid } from "./OrderGrid";
import { useEffect, useState } from "react";
import order from "../../assets/image/order.png";
export function OrderPage({ cart , products ,loadCart}) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get("/api/orders?expand=products").then((response) => {
      setOrders(response.data);
    });
  }, []);

  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/png" href={order} />
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrderGrid orders={orders } products={products}loadCart={loadCart} />
      </div>
    </>
  );
}
