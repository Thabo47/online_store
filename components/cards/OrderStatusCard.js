import { View } from "react-native";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";

export const OrderStatusCard = ({ order }) => (
  <GlassCard>
    <View style={{ gap: 12 }}>
      <AppText weight="bold" style={{ fontSize: 19 }}>
        {order.storeName ?? `Order ${order.id}`}
      </AppText>
      <AppText tone="accent">{order.status ?? order.deliveryStatus}</AppText>
      <AppText tone="muted">Arrival in {order.eta ?? "25 min"}</AppText>
      <AppText tone="muted">Payment: {order.paymentStatus ?? "pending"}</AppText>
      <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
        {(order.progress ?? []).map((step) => (
          <View key={step} style={{ backgroundColor: "rgba(11,79,179,0.1)", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}>
            <AppText style={{ fontSize: 12 }}>{step}</AppText>
          </View>
        ))}
      </View>
    </View>
  </GlassCard>
);
