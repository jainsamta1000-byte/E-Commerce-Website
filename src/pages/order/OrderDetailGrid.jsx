import { Fragment } from "react";
import { Link } from "react-router-dom";
import buyAgainIcon from "../../assets/image/icons/buy-again.png";
import dayjs from "dayjs";
export function OrderDetailGrid({ order }) {
    return (
        <>
         <div className="order-details-grid">
                {order.products.map((orderProduct) => {
                  return (
                    <Fragment key={orderProduct.product.id}>
                      <div className="product-image-container">
                        <img src={orderProduct.product.image} />
                      </div>
                      <div className="product-details">
                        <div className="product-name">
                          {orderProduct.product.name}
                        </div>
                        <div className="product-delivery-date">
                          Arriving on:{" "}
                          {dayjs(order.deliveryTimeMs).format("MMMM D, YYYY")}
                        </div>
                        <div className="product-quantity">
                          Quantity: {orderProduct.quantity}
                        </div>
                        <button className="buy-again-button button-primary">
                          <img className="buy-again-icon" src={buyAgainIcon} />
                          <span className="buy-again-message">Add to Cart</span>
                        </button>
                      </div>

                      <div className="product-actions">
                        <Link to={`/track/${order.id}/${orderProduct.product.id}`}>
                          <button className="track-package-button button-secondary">
                            Track package
                          </button>
                        </Link>
                      </div>
                    </Fragment>
                  );
                })}

               
              </div>
        </>
    );
}