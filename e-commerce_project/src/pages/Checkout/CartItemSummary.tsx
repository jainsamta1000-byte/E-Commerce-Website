import dayjs from "dayjs";
import { formatMoney } from "../../utility/utility";
import { DeliveryOption } from "./DeliveryOption";
import axios from "axios";
import { useState } from "react";

export function CartItemSummary({ cartItem, deliveryOptions, loadCart }) {
  const [isEditing, setIsEditing] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
    return deliveryOption.id === cartItem.deliveryOptionId;
  });

  const DeleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const handleSave = async () => {
    const updatedQuantity = Number(quantity);
    if (!Number.isFinite(updatedQuantity) || updatedQuantity <= 0) {
      return;
    }

    try {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: updatedQuantity,
      });
      await loadCart();
      setIsEditing(false);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const startEditing = () => {
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setQuantity(cartItem.quantity);
    setIsEditing(false);
  };

  return (
    <div key={cartItem.productId} className="cart-item-container">
      <div className="delivery-date">
        Delivery date:{" "}
        {selectedDeliveryOption
          ? dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
              "dddd, MMMM D",
            )
          : "Not specified"}
      </div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            {formatMoney(cartItem.product.priceCents)}
          </div>

          <div className="product-quantity">
            <span>
              Quantity:{" "}
              {isEditing ? (
                <input
                  type="number"
                  className="textbox"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  style={{ width: "50px" }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      handleSave(); 
                    } else if (event.key === "Escape") {
                      setQuantity(cartItem.quantity);
                      startEditing(false);
                    }
                  }}
                />
              ) : (
                <span className="quantity-label">{cartItem.quantity}</span>
              )}
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={isEditing ? handleSave : startEditing}
            >
              {isEditing ? "Save" : "Update"}
            </span>
          
            <span
              className="delete-quantity-link link-primary"
              onClick={DeleteCartItem}
            >
              Delete
            </span>
          </div>
        </div>

        <DeliveryOption
          loadCart={loadCart}
          deliveryOptions={deliveryOptions}
          cartItem={cartItem}
        />
      </div>
    </div>
  );
}
