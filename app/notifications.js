import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useCustomerOrders, useDeliveryOrders, useUpdateDeliveryOrder } from "@/features/orders/useOrders";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

const orderStages = [
  { key: "payment", label: "Payment" },
  { key: "accepted", label: "Accepted" },
  { key: "preparing", label: "Preparing" },
  { key: "picked_up", label: "On the Way" },
  { key: "delivered", label: "Delivered" }
];

const stageIndexFor = (order) => {
  if (order.deliveryStatus === "delivered") {
    return 4;
  }

  if (order.deliveryStatus === "picked_up") {
    return 3;
  }

  if (order.deliveryStatus === "accepted") {
    return 2;
  }

  if (order.deliveryStatus === "ready_for_delivery") {
    return 1;
  }

  return order.paymentStatus && order.paymentStatus !== "pending_confirmation" ? 1 : 0;
};

const stageMessageFor = (order) => {
  const stageIndex = stageIndexFor(order);
  const messages = [
    "Payment is being confirmed before the store starts preparing your basket.",
    "Your order is accepted and waiting for store preparation.",
    "The store is preparing your items for pickup.",
    "Your driver has picked up the order and is on the way.",
    "Your order has been delivered."
  ];

  return messages[stageIndex];
};

const currentStageFor = (order) => orderStages[stageIndexFor(order)]?.label ?? "Payment";

const OrderStageProgress = ({ order }) => {
  const { colors } = useAppTheme();
  const activeIndex = stageIndexFor(order);

  return (
    <View style={{ gap: 8, marginTop: 4 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {orderStages.map((stage, index) => {
          const active = index <= activeIndex;

          return (
            <View key={stage.key} style={{ flex: 1, alignItems: "center" }}>
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: active ? colors.primary : colors.cardStrong, borderWidth: 1, borderColor: active ? colors.primary : colors.border, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name={active ? "checkmark" : "ellipse-outline"} size={13} color={active ? "#FFFFFF" : colors.textMuted} />
              </View>
              {index < orderStages.length - 1 ? (
                <View style={{ position: "absolute", left: "62%", right: "-38%", top: 10, height: 2, backgroundColor: index < activeIndex ? colors.secondary : colors.border }} />
              ) : null}
            </View>
          );
        })}
      </View>
      <View style={{ flexDirection: "row" }}>
        {orderStages.map((stage) => (
          <AppText key={stage.key} tone="muted" style={{ flex: 1, textAlign: "center", fontSize: 10 }}>{stage.label}</AppText>
        ))}
      </View>
    </View>
  );
};

const NotificationRow = ({ icon, title, body, tone = "default", action, children }) => {
  const { colors } = useAppTheme();
  const iconColor = tone === "alert" ? "#C92A4B" : tone === "success" ? colors.secondary : colors.primary;

  return (
    <GlassCard style={{ borderRadius: 24 }}>
      <View style={{ flexDirection: "row", gap: 14 }}>
        <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(11,79,179,0.1)", alignItems: "center", justifyContent: "center" }}>
          <Ionicons name={icon} size={21} color={iconColor} />
        </View>
        <View style={{ flex: 1, gap: 5 }}>
          <AppText weight="bold">{title}</AppText>
          <AppText tone="muted">{body}</AppText>
          {children}
          {action}
        </View>
      </View>
    </GlassCard>
  );
};

const CustomerOrderNotificationCard = ({ order }) => {
  const router = useRouter();
  const { colors } = useAppTheme();
  const stage = currentStageFor(order);
  const delivered = order.deliveryStatus === "delivered";
  const paid = order.paymentStatus === "paid" || order.paymentStatus === "collected";

  return (
    <GlassCard style={{ borderRadius: 24, borderColor: delivered ? "rgba(13,142,111,0.28)" : colors.border }}>
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 18, backgroundColor: delivered ? "rgba(13,142,111,0.12)" : "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
            <Ionicons name={delivered ? "checkmark-done" : "receipt-outline"} size={24} color={delivered ? colors.secondary : colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText weight="bold" style={{ fontSize: 17 }}>{delivered ? "Order delivered" : "Order update"}</AppText>
            <AppText tone="muted" numberOfLines={1}>#{order.id} - {order.items?.length ?? 0} items</AppText>
          </View>
          <View style={{ alignItems: "flex-end", gap: 4 }}>
            <AppText weight="bold">LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
            <AppText tone="muted" style={{ fontSize: 12 }}>{order.eta && !delivered ? `ETA ${order.eta}` : "Complete"}</AppText>
          </View>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: delivered ? "rgba(13,142,111,0.12)" : "rgba(11,79,179,0.12)" }}>
            <AppText style={{ color: delivered ? colors.secondary : colors.primary, fontSize: 12 }}>{stage}</AppText>
          </View>
          <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: paid ? "rgba(13,142,111,0.12)" : "rgba(201,42,75,0.1)" }}>
            <AppText style={{ color: paid ? colors.secondary : "#C92A4B", fontSize: 12 }}>{paid ? "Payment confirmed" : order.paymentStatus ?? "payment pending"}</AppText>
          </View>
          <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: colors.cardStrong }}>
            <AppText tone="muted" style={{ fontSize: 12 }}>{order.paymentMethod ?? "payment"}</AppText>
          </View>
        </View>

        <AppText tone="muted">{stageMessageFor(order)}</AppText>
        <OrderStageProgress order={order} />

        <View style={{ flexDirection: "row", gap: 12 }}>
          <Pressable onPress={() => router.push(`/tracking/${order.id}`)} style={{ flex: 1 }}>
            <View style={{ borderRadius: 16, paddingVertical: 12, alignItems: "center", backgroundColor: colors.primary }}>
              <AppText weight="bold" style={{ color: "#FFFFFF" }}>Track Order</AppText>
            </View>
          </Pressable>
          <Pressable onPress={() => router.push("/(tabs)/orders")} style={{ flex: 1 }}>
            <View style={{ borderRadius: 16, paddingVertical: 12, alignItems: "center", backgroundColor: colors.cardStrong, borderWidth: 1, borderColor: colors.border }}>
              <AppText weight="bold">Details</AppText>
            </View>
          </Pressable>
        </View>
      </View>
    </GlassCard>
  );
};

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const role = useAppStore((state) => state.role);
  const user = useAppStore((state) => state.user);
  const { data: customerOrders = [] } = useCustomerOrders(user?.id);
  const { data: deliveryOrders = [] } = useDeliveryOrders();
  const updateDeliveryMutation = useUpdateDeliveryOrder();
  const openJobs = deliveryOrders.filter((order) => !order.driver?.id || order.deliveryStatus === "ready_for_delivery");
  const activeJobs = deliveryOrders.filter((order) => order.driver?.id === user?.id && order.deliveryStatus !== "delivered");
  const customerNotifications = customerOrders;
  const driverNotifications = [
    ...openJobs.map((order) => ({
      id: `open-${order.id}`,
      icon: "briefcase-outline",
      title: "New delivery job",
      body: `${order.customerName} - ${order.items?.length ?? 0} items - LSL ${Number(order.total ?? 0).toFixed(2)}`,
      action: (
        <PrimaryButton
          label={updateDeliveryMutation.isPending ? "Accepting..." : "Accept job"}
          onPress={() =>
            updateDeliveryMutation.mutate({
              orderId: order.id,
              driver: user,
              deliveryStatus: "accepted"
            })
          }
        />
      )
    })),
    ...activeJobs.map((order) => ({
      id: `active-${order.id}`,
      icon: "navigate-outline",
      title: "Active delivery",
      body: `Order ${order.id}: ${order.deliveryStatus} - ETA ${order.eta ?? "25 min"}`,
      tone: "success",
      action: (
        <Pressable onPress={() => router.push(`/tracking/${order.id}`)}>
          <AppText weight="bold" style={{ color: colors.primary }}>Open route</AppText>
        </Pressable>
      )
    }))
  ];
  const notifications = role === "driver" ? driverNotifications : customerNotifications;

  return (
    <Screen hideBackButton contentContainerStyle={{ paddingTop: 18 }}>
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={26} color={colors.text} />
          </Pressable>
          <AppText weight="bold" style={{ fontSize: 22 }}>Notifications</AppText>
          <View style={{ width: 26 }} />
        </View>

        <GlassCard>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="notifications" size={23} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <AppText weight="bold">{role === "driver" ? "Delivery alerts" : "Order alerts"}</AppText>
              <AppText tone="muted">{notifications.length} active notification{notifications.length === 1 ? "" : "s"}</AppText>
            </View>
          </View>
        </GlassCard>

        {notifications.length ? (
          role === "driver" ? (
            notifications.map((notification) => (
              <NotificationRow
                key={notification.id}
                icon={notification.icon}
                title={notification.title}
                body={notification.body}
                tone={notification.tone}
                action={notification.action}
              />
            ))
          ) : (
            notifications.map((order) => <CustomerOrderNotificationCard key={order.id} order={order} />)
          )
        ) : (
          <GlassCard>
            <View style={{ alignItems: "center", gap: 10, paddingVertical: 10 }}>
              <Ionicons name="notifications-off-outline" size={34} color={colors.textMuted} />
              <AppText weight="bold">No notifications right now.</AppText>
              <AppText tone="muted" style={{ textAlign: "center" }}>
                {role === "driver" ? "New delivery jobs will appear here." : "Order updates will appear here after checkout."}
              </AppText>
            </View>
          </GlassCard>
        )}
      </View>
    </Screen>
  );
}
