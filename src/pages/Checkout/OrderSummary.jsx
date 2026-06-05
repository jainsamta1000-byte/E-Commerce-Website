import dayjs from "dayjs";
import { formatMoney } from "../../utility/utility";
import { DeliveryOption } from "./DeliveryOption";
import axios from "axios";
export function OrderSummary({ cart, deliveryOptions, loadCart }) {
    return (
         <div className="order-summary">
            {deliveryOptions.length > 0 &&
              cart.map((cartItem) => {
                const selectedDeliveryOption = deliveryOptions.find(
                  (deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId;
                  },
                );
                const DeleteCartItem = async () => {
                  await axios.delete(`/api/cart-items/${cartItem.productId}`);
                  await loadCart();
                }

                return (
                  <div key={cartItem.productId} className="cart-item-container">
                    <div className="delivery-date">
                      Delivery date:{" "}
                      {selectedDeliveryOption
                        ? dayjs(
                            selectedDeliveryOption.estimatedDeliveryTimeMs,
                          ).format("dddd, MMMM D")
                        : "Not specified"}
                    </div>

                    <div className="cart-item-details-grid">
                      <img
                        className="product-image"
                        src={cartItem.product.image}
                      />

                      <div className="cart-item-details">
                        <div className="product-name">
                          {cartItem.product.name}
                        </div>
                        <div className="product-price">
                          {formatMoney(cartItem.product.priceCents)}
                        </div>
                        <div className="product-quantity">
                          <span>
                            Quantity:{" "}
                            <span className="quantity-label">
                              {cartItem.quantity}
                            </span>
                          </span>
                          <span className="update-quantity-link link-primary">
                            Update
                          </span>
                          <span className="delete-quantity-link link-primary"
                            onClick={DeleteCartItem}>
                            Delete
                          </span>
                        </div>
                      </div>

                   <DeliveryOption loadCart={loadCart} 
                   deliveryOptions={deliveryOptions} cartItem={cartItem} />
                    </div>
                  </div>
                );
              })}
          </div>
    );}