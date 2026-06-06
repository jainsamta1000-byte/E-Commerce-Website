const DAY_MS = 24 * 60 * 60 * 1000;
const now = Date.now();

export const defaultOrders = [
  {
    id: "27cba69d-4c3d-4098-b42d-ac7fa62b7664",
    orderTimeMs: now - 2 * DAY_MS,
    totalCostCents: 3506,
    products: [
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 1,
        estimatedDeliveryTimeMs: now + 2 * DAY_MS
      },
      {
        productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
        quantity: 2,
        estimatedDeliveryTimeMs: now + 1 * DAY_MS
      }
    ]
  },
  {
    id: "b6b6c212-d30e-4d4a-805d-90b52ce6b37d",
    orderTimeMs: now - 5 * DAY_MS,
    totalCostCents: 4190,
    products: [
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 2,
        estimatedDeliveryTimeMs: now + 3 * DAY_MS
      }
    ]
  }
];
