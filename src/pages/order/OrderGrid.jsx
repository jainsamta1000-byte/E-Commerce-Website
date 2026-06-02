import dayjs from "dayjs";
import { formatMoney } from "../../utility/utility";
import { OrderDetailGrid } from "./OrderDetailGrid";
export function OrderGrid({ orders }) {
    return (

        <>
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-container">
              <div className="order-header">
                <div className="order-header-left-section">
                  <div className="order-date">
                    <div className="order-header-label">Order Placed:</div>
                    <div>{dayjs(order.orderTimeMs).format("MMMM D, YYYY")}</div>
                  </div>
                  <div className="order-total">
                    <div className="order-header-label">Total:</div>
                    <div>{formatMoney(order.totalCostCents)}</div>
                  </div>
                </div>

                <div className="order-header-right-section">
                  <div className="order-header-label">Order ID:</div>
                  <div>{order.id}</div>
                </div>
              </div>
             <OrderDetailGrid order={order} />
            </div>
          ))}
        </div>
        </>
    );
}