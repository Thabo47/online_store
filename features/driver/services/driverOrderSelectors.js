export const getDriverOrderGroups = (orders = [], userId) => {
  const assignedJobs = orders.filter((order) => order.driver?.id === userId && order.deliveryStatus !== "delivered");
  const availableJobs = orders.filter((order) => !order.driver?.id && order.deliveryStatus === "ready_for_delivery");
  const completedJobs = orders.filter((order) => order.driver?.id === userId && order.deliveryStatus === "delivered");
  const cashToCollect = assignedJobs
    .filter((order) => order.paymentStatus === "pending_collection")
    .reduce((sum, order) => sum + Number(order.total ?? 0), 0);

  return {
    assignedJobs,
    availableJobs,
    activeJobs: assignedJobs,
    openJobs: availableJobs,
    completedJobs,
    cashToCollect
  };
};
