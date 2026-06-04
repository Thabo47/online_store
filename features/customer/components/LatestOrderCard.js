import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { useAppTheme } from "@/hooks/useAppTheme";

const orderStageLabel = (order) => {
  if (order?.deliveryStatus === "delivered") {
    return "Delivered";
  }

  if (order?.deliveryStatus === "picked_up") {
    return "On the way";
  }

  if (order?.deliveryStatus === "accepted") {
    return "Preparing";
  }

  if (order?.deliveryStatus === "ready_for_delivery") {
    return "Accepted";
  }

  return "Payment";
};

const paymentTextFor = (order) => {
  if (order?.paymentStatus === "paid") {
    return "Payment confirmed";
  }

  if (order?.paymentStatus === "pending_collection") {
    return "Cash collection pending";
  }

  return "Payment pending";
};

export const LatestOrderCard = ({ order, onPress }) => {
  const { colors } = useAppTheme();
  const delivered = order?.deliveryStatus === "delivered";
  const stage = orderStageLabel(order);
  const iconName = delivered ? "checkmark-done" : "trail-sign-outline";
  const iconColor = delivered ? colors.secondary : colors.primary;

  if (!order) {
    return null;
  }

  return (
    <Pressable onPress={onPress}>
      <GlassCard style={{ borderRadius: 24, borderColor: delivered ? "rgba(13,142,111,0.28)" : colors.border }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: delivered ? "rgba(13,142,111,0.12)" : "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
            <Ionicons name={iconName} size={25} color={iconColor} />
          </View>
          <View style={{ flex: 1, gap: 5 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <AppText weight="bold" style={{ fontSize: 16 }}>{delivered ? "Order delivered" : "Latest order update"}</AppText>
              <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: delivered ? "rgba(13,142,111,0.12)" : "rgba(11,79,179,0.12)" }}>
                <AppText style={{ color: iconColor, fontSize: 12 }}>{stage}</AppText>
              </View>
            </View>
            <AppText tone="muted" numberOfLines={1}>Order #{order.id}</AppText>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <AppText tone="muted" style={{ fontSize: 12 }}>{paymentTextFor(order)}</AppText>
              {!delivered ? <AppText tone="muted" style={{ fontSize: 12 }}>ETA {order.eta ?? "25 min"}</AppText> : null}
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </View>
      </GlassCard>
    </Pressable>
  );
};
