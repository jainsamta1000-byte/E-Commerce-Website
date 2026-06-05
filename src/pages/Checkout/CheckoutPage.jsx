import "./CheckoutPage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { CheckoutHeader } from "./CheckoutHeader";
import trolly from "../../assets/image/cart.png";
import { PaymentSummary } from "./PaymentSummary";
import { OrderSummary } from "./OrderSummary";
export function CheckoutPage({ cart , loadCart}) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() =>{
     (async () => {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime",
      );

      setDeliveryOptions(response.data);
    })();
  },[])
  useEffect(() => {
  
    (async () => {
      const response = await axios.get("/api/payment-summary");

      setPaymentSummary(response.data);
    })();
  }, [cart]);
  return (
    <>
      <title>Checkout</title>
      <link rel="icon" type="image/png" href={trolly} />
      <CheckoutHeader cart={cart} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
         <OrderSummary cart={cart} loadCart={loadCart} deliveryOptions={deliveryOptions} />
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </>
  );
}
