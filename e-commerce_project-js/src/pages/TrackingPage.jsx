import "./TrackingPage.css";
import { NavLink, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { Header } from "../Components/Header";

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();
  const [order, setOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(
          `/api/orders/${orderId}?expand=products`,
        );
        const orderData = response.data;
        const products = orderData.products || [];
        const filteredItems = productId
          ? products.filter(
              (item) =>
                String(item.productId) === String(productId) ||
                String(item.product?.id) === String(productId),
            )
          : products;

        setOrder(orderData);
        setOrderItems(filteredItems);
      } catch (error) {
        console.error("Error fetching order:", error);
        setOrder(null);
        setOrderItems([]);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId, productId]);

  return (
    <>
      <Header cart={cart} />
      <div className="tracking-page">
        <div className="order-tracking">
          <NavLink className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </NavLink>

          {orderItems.length === 0 ? (
            <div className="tracking-empty">
              No tracking data available for this order item.
            </div>
          ) : (
            orderItems.map((item) => {
              const product = item.product || {};
              const orderTimeMs = order?.orderTimeMs ?? item.orderTimeMs;
              const deliveryTimeMs = item.estimatedDeliveryTimeMs;
              const nowMs = dayjs().valueOf();
              const totalDurationMs = Math.max(1, deliveryTimeMs - orderTimeMs);
              const elapsedMs = Math.min(
                Math.max(0, nowMs - orderTimeMs),
                totalDurationMs,
              );
              const rawPercent = (elapsedMs / totalDurationMs) * 100;
              const deliveryPercent = Math.round(rawPercent) ; // Round to nearest 0.5%
              const placedAt = orderTimeMs
                ? dayjs(orderTimeMs).format("dddd, MMM D")
                : "Unknown";
              const arrivalAt = deliveryTimeMs
                ? dayjs(deliveryTimeMs).format("dddd, MMM D")
                : "Unknown";

              const isPreparing = deliveryPercent < 33;
              const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
              const isDelivered = deliveryPercent === 100;
              return (
                <div
                  key={item.productId ?? item.id}
                  className="product-container"
                >
                  <div className="delivery-date">Arriving on {arrivalAt}</div>

                  <div className="product-info">
                    {product.name || "Product details unavailable"}
                  </div>

                  <div className="product-info">Quantity: {item.quantity}</div>

                  {product.image ? (
                    <img
                      className="product-image"
                      src={product.image}
                      alt={product.name || "Product image"}
                    />
                  ) : null}

                  <div className="delivery-details">
                    <div>Placed at: {placedAt}</div>
                    {deliveryPercent >= 100 ? (
                      <div>Delivered on: {arrivalAt}</div>
                    ) : (
                      <div>Estimated delivery: {arrivalAt}</div>
                    )}
                  </div>

                  <div className="progress-labels-container">
                    <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
                      Preparing
                    </div>
                    <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
                      Shipped
                    </div>
                    <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
                      Delivered
                    </div>
                  </div>

                  <div className="progress-bar-container">
                    <div
                      className="progress-bar"
                      style={{ width: `${deliveryPercent}%` }}
                    ></div>
                  </div>
                  <div className="progress-percent">
                    <div className={`current-status`}>
                      {deliveryPercent}% complete
                    </div>
                  </div>
                </div>
                
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
