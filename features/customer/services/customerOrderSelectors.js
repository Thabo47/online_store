export const getCustomerOrderSummary = (orders = []) => ({
  latestOrder: orders[0],
  activeNotificationCount: orders.filter((order) => order.deliveryStatus !== "delivered").length
});
