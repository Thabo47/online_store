import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { OrderStatusCard } from "@/components/cards/OrderStatusCard";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useCustomerOrders, useDeliveryOrders, useUpdateDeliveryOrder } from "@/features/orders/useOrders";
import { getDriverOrderGroups } from "@/features/driver/services/driverOrderSelectors";
import { GlassCard } from "@/components/ui/GlassCard";
import { useAppStore } from "@/store/appStore";

export default function OrdersScreen() {
  const router = useRouter();
  const role = useAppStore((state) => state.role);
  const user = useAppStore((state) => state.user);
  const { data: customerOrders = [] } = useCustomerOrders(user?.id);
  const { data: deliveryOrders = [] } = useDeliveryOrders();
  const { assignedJobs, availableJobs } = getDriverOrderGroups(deliveryOrders, user?.id);
  const updateDeliveryMutation = useUpdateDeliveryOrder();
  const latestOrder = customerOrders[0];
  const updateDelivery = (order, deliveryStatus) =>
    updateDeliveryMutation.mutate({
      orderId: order.id,
      driver: user,
      deliveryStatus
    });
  const nextDriverAction = (order) => {
    if (order.deliveryStatus === "ready_for_delivery") {
      return ["Accept delivery", "accepted"];
    }

    if (order.deliveryStatus === "accepted") {
      return ["Mark picked up", "picked_up"];
    }

    if (order.deliveryStatus === "picked_up") {
      return [order.paymentMethod === "cash" ? "Complete and collect cash" : "Complete delivery", "delivered"];
    }

    return null;
  };

  if (role === "driver") {
    return (
      <Screen>
        <View style={{ marginVertical: 10, gap: 12 }}>
          <AppText weight="bold" style={{ fontSize: 28 }}>
            Trips
          </AppText>
          <AppText weight="bold" style={{ fontSize: 18 }}>Assigned jobs</AppText>
          {assignedJobs.length ? (
            assignedJobs.map((order) => (
              <GlassCard key={order.id}>
                <View style={{ gap: 8 }}>
                  <AppText weight="bold">Order {order.id}</AppText>
                  <AppText tone="muted">{order.customerName} - {order.items?.length ?? 0} items - LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
                  <AppText tone="accent">{order.deliveryStatus} - {order.paymentStatus}</AppText>
                  {(order.items ?? []).slice(0, 3).map((item) => (
                    <AppText key={item.productId} tone="muted">{item.quantity} x {item.name}</AppText>
                  ))}
                  {nextDriverAction(order) ? (
                    <PrimaryButton
                      label={updateDeliveryMutation.isPending ? "Updating..." : nextDriverAction(order)[0]}
                      onPress={() => updateDelivery(order, nextDriverAction(order)[1])}
                    />
                  ) : null}
                  <PrimaryButton label="Open delivery" onPress={() => router.push(`/tracking/${order.id}`)} />
                </View>
              </GlassCard>
            ))
          ) : (
            <GlassCard>
              <AppText weight="bold">No assigned jobs yet.</AppText>
              <AppText tone="muted">Jobs you accept will appear here.</AppText>
            </GlassCard>
          )}

          <AppText weight="bold" style={{ fontSize: 18, marginTop: 6 }}>Available jobs</AppText>
          {availableJobs.length ? (
            availableJobs.map((order) => (
              <GlassCard key={order.id}>
                <View style={{ gap: 8 }}>
                  <AppText weight="bold">Order {order.id}</AppText>
                  <AppText tone="muted">{order.customerName} - {order.items?.length ?? 0} items - LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
                  <AppText tone="accent">{order.deliveryStatus} - {order.paymentStatus}</AppText>
                  {(order.items ?? []).slice(0, 3).map((item) => (
                    <AppText key={item.productId} tone="muted">{item.quantity} x {item.name}</AppText>
                  ))}
                  <PrimaryButton
                    label={updateDeliveryMutation.isPending ? "Updating..." : "Accept delivery"}
                    onPress={() => updateDelivery(order, "accepted")}
                  />
                  <PrimaryButton label="View delivery" onPress={() => router.push(`/tracking/${order.id}`)} />
                </View>
              </GlassCard>
            ))
          ) : (
            <GlassCard>
              <AppText weight="bold">No available jobs right now.</AppText>
              <AppText tone="muted">New customer orders ready for delivery will appear here.</AppText>
            </GlassCard>
          )}
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{ marginVertical: 10, gap: 12 }}>
        <AppText weight="bold" style={{ fontSize: 28 }}>
          Orders
        </AppText>
        {customerOrders.length ? (
          customerOrders.map((order) => <OrderStatusCard key={order.id} order={order} />)
        ) : (
          <GlassCard>
            <AppText weight="bold">No orders yet.</AppText>
            <AppText tone="muted">Place an order from your cart and it will appear here.</AppText>
          </GlassCard>
        )}
        {latestOrder ? <PrimaryButton label="Track latest delivery" onPress={() => router.push(`/tracking/${latestOrder.id}`)} /> : null}
      </View>
    </Screen>
  );
}
