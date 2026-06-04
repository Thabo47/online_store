import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { TrackingMap } from "@/components/maps/TrackingMap";
import { useOrder } from "@/features/orders/useOrders";
import { useAppTheme } from "@/hooks/useAppTheme";
import { maseruRoute } from "@/backend/maps/route";

const trackingSteps = [
  { key: "placed", label: "Order Placed", icon: "receipt-outline" },
  { key: "accepted", label: "Accepted", icon: "checkmark-circle-outline" },
  { key: "ready", label: "In Progress", icon: "cube-outline" },
  { key: "picked_up", label: "On the Way", icon: "bicycle-outline" },
  { key: "delivered", label: "Delivered", icon: "home-outline" }
];

const progressRank = {
  ready_for_delivery: 2,
  accepted: 2,
  picked_up: 3,
  delivered: 4
};

const statusForStep = (order, index) => {
  const rank = progressRank[order?.deliveryStatus] ?? 0;
  return index <= rank;
};

export default function TrackingScreen() {
  const { id } = useLocalSearchParams();
  const { colors } = useAppTheme();
  const { data: order } = useOrder(id);
  const driverLocation = order?.driverLocation ?? maseruRoute[maseruRoute.length - 1];
  const destination = order?.destination ?? maseruRoute[0];
  const itemCount = order?.items?.reduce((sum, item) => sum + Number(item.quantity ?? 0), 0) ?? 0;

  return (
    <Screen contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={{ marginVertical: 18, gap: 18 }}>
        <View style={{ alignItems: "center", gap: 6 }}>
          <AppText weight="bold" style={{ fontSize: 30 }}>Track Your Order</AppText>
          <AppText tone="muted">Home / Orders / {id}</AppText>
        </View>

        <GlassCard style={{ padding: 0 }}>
          <TrackingMap destination={destination} driverLocation={driverLocation} />
        </GlassCard>

        {order ? (
          <>
            <GlassCard>
              <View style={{ gap: 18 }}>
                <View>
                  <AppText weight="bold" style={{ fontSize: 18 }}>Order Status</AppText>
                  <AppText tone="muted">Order ID: #{order.id}</AppText>
                  <AppText tone="accent">{order.status ?? order.deliveryStatus}</AppText>
                </View>

                <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
                  {trackingSteps.map((step, index) => {
                    const active = statusForStep(order, index);

                    return (
                      <View key={step.key} style={{ flex: 1, alignItems: "center" }}>
                        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: active ? colors.primary : colors.cardStrong, borderWidth: 1, borderColor: active ? colors.primary : colors.border, alignItems: "center", justifyContent: "center" }}>
                          <Ionicons name={step.icon} size={19} color={active ? "#FFFFFF" : colors.textMuted} />
                        </View>
                        {index < trackingSteps.length - 1 ? (
                          <View style={{ position: "absolute", top: 19, left: "62%", right: "-38%", height: 3, borderRadius: 99, backgroundColor: statusForStep(order, index + 1) ? colors.secondary : colors.border }} />
                        ) : null}
                        <AppText weight="medium" style={{ marginTop: 8, fontSize: 11, textAlign: "center" }}>{step.label}</AppText>
                        <AppText tone="muted" style={{ marginTop: 4, fontSize: 10, textAlign: "center" }}>
                          {active ? "Updated" : "Expected"}
                        </AppText>
                      </View>
                    );
                  })}
                </View>
              </View>
            </GlassCard>

            <GlassCard>
              <View style={{ gap: 14 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                  <View style={{ flex: 1 }}>
                    <AppText weight="bold">Delivery Details</AppText>
                    <AppText tone="muted">ETA {order.eta ?? "25 min"}</AppText>
                  </View>
                  <View style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "rgba(13,142,111,0.12)" }}>
                    <AppText style={{ color: colors.secondary }}>{order.paymentStatus ?? "pending"}</AppText>
                  </View>
                </View>
                <AppText>{order.driver?.name ?? "Driver pending"}</AppText>
                <AppText tone="muted">{order.driver?.vehicle ?? "Awaiting assignment"}</AppText>
                <AppText tone="muted">{itemCount} items - LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
              </View>
            </GlassCard>

            <GlassCard>
              <View style={{ gap: 14 }}>
                <AppText weight="bold" style={{ fontSize: 18 }}>Products</AppText>
                {(order.items ?? []).map((item) => (
                  <View key={item.productId} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border }}>
                    <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: "rgba(11,79,179,0.1)", alignItems: "center", justifyContent: "center" }}>
                      <Ionicons name="basket-outline" size={22} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <AppText weight="bold">{item.name}</AppText>
                      <AppText tone="muted">{item.unit ?? "Item"} | Qty. {item.quantity}</AppText>
                    </View>
                    <AppText weight="bold">LSL {Number(item.subtotal ?? 0).toFixed(2)}</AppText>
                  </View>
                ))}
              </View>
            </GlassCard>

            <View style={{ flexDirection: "row", gap: 12 }}>
              <GlassCard style={{ flex: 1 }}>
                <View style={{ alignItems: "center", gap: 8 }}>
                  <Ionicons name="card-outline" size={24} color={colors.primary} />
                  <AppText weight="bold">Flexible Payment</AppText>
                  <AppText tone="muted" style={{ textAlign: "center", fontSize: 12 }}>{order.paymentMethod}</AppText>
                </View>
              </GlassCard>
              <GlassCard style={{ flex: 1 }}>
                <View style={{ alignItems: "center", gap: 8 }}>
                  <Ionicons name="headset-outline" size={24} color={colors.primary} />
                  <AppText weight="bold">Support</AppText>
                  <AppText tone="muted" style={{ textAlign: "center", fontSize: 12 }}>Available all day</AppText>
                </View>
              </GlassCard>
            </View>
          </>
        ) : (
          <GlassCard>
            <AppText weight="bold">Order not found.</AppText>
            <AppText tone="muted">The delivery will appear here after checkout writes it to Firestore.</AppText>
          </GlassCard>
        )}
      </View>
    </Screen>
  );
}
