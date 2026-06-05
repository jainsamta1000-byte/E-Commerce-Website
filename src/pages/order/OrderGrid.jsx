import { OrderHeader } from "./OrderHeader";
import { OrderDetailGrid } from "./OrderDetailGrid";
export function OrderGrid({ orders, products, loadCart }) {
    return (

        <>
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-container">
             <OrderHeader order={order} />
             <OrderDetailGrid order={order} products={products} loadCart={loadCart} />
            </div>
          ))}
        </div>
        </>
    );
}