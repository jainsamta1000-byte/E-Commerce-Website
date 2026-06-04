import { formatMoney } from "../../utility/utility";
import axios from "axios";
import { useState } from "react";
import checkmarkIcon from "../../assets/image/icons/checkmark.png";
export function ProductContainer({ product, loadCart }) {
  const [quantity, setQuantity] = useState(1);
  const AddToCart = async () => {
                await axios.post("/api/cart-items", {
                  productId: product.id,
                  quantity: quantity,
                });
                await loadCart();}
              
  return (
    <>
      
       <div  className="product-container">
            <div className="product-image-container">
              <img
                className="product-image"
                src={product.image}
                alt={product.name}
              />
            </div>

            <div className="product-name limit-text-to-2-lines">
              {product.name}
            </div>

            <div className="product-rating-container">
              <img
                className="product-rating-stars"
                src={`images/ratings/rating-${Math.round(product.rating.stars * 10)}.png`}
                alt={`${product.rating.stars}-star rating`}
              />
              <div className="product-rating-count link-primary">
                {product.rating.count}
              </div>
            </div>

            <div className="product-price">
              {formatMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart">
              <img src={checkmarkIcon} />
              Added
            </div>

            <button
              className="add-to-cart-button button-primary"
              onClick={AddToCart}
            >
              Add to Cart
            </button>
          </div>
    </>
  );
}
export default ProductContainer;
