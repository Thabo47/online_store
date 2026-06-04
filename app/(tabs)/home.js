import { useMemo, useState } from "react";
import { View, Pressable } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { SearchBar } from "@/components/ui/SearchBar";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { BannerCard } from "@/components/cards/BannerCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { StoreCard } from "@/components/cards/StoreCard";
import { banners, categories, savingsTools } from "@/constants/mockData";
import { getCustomerOrderSummary } from "@/features/customer/services/customerOrderSelectors";
import { getDriverOrderGroups } from "@/features/driver/services/driverOrderSelectors";
import { useCustomerOrders, useDeliveryOrders, useUpdateDeliveryOrder } from "@/features/orders/useOrders";
import { useProducts } from "@/features/products/useProducts";
import { useNearestStores } from "@/features/stores/useNearestStores";
import { getCurrentDeviceLocation } from "@/backend/location/deviceLocation";
import { useAppStore } from "@/store/appStore";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [trackOrderOpen, setTrackOrderOpen] = useState(false);
  const stores = useNearestStores();
  const { data: products = [] } = useProducts();
  const role = useAppStore((state) => state.role);
  const user = useAppStore((state) => state.user);
  const language = useAppStore((state) => state.language);
  const lowDataMode = useAppStore((state) => state.lowDataMode);
  const locationStatus = useAppStore((state) => state.locationStatus);
  const setUserLocation = useAppStore((state) => state.setUserLocation);
  const setLocationStatus = useAppStore((state) => state.setLocationStatus);
  const { colors } = useAppTheme();
  const { data: deliveryOrders = [] } = useDeliveryOrders();
  const { data: customerOrders = [] } = useCustomerOrders(user?.id);
  const updateDeliveryMutation = useUpdateDeliveryOrder();
  const { activeNotificationCount: customerNotificationCount, latestOrder: latestCustomerOrder } = getCustomerOrderSummary(customerOrders);
  const requestLocation = async () => {
    try {
      setLocationStatus("loading");
      const result = await getCurrentDeviceLocation();
      setLocationStatus(result.status);
      setUserLocation(result.location);
    } catch {
      setLocationStatus("error");
    }
  };

  const filteredProducts = useMemo(() => {
    return activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory);
  }, [activeCategory, products]);

  const filteredStores = useMemo(() => {
    if (activeCategory === "All") {
      return stores;
    }

    const storeIds = new Set(filteredProducts.map((product) => product.storeId));
    return stores.filter((store) => store.category === activeCategory || storeIds.has(store.id));
  }, [activeCategory, filteredProducts, stores]);

  if (role === "driver") {
    const { activeJobs, openJobs, completedJobs, cashToCollect } = getDriverOrderGroups(deliveryOrders, user?.id);
    const acceptOrder = (orderId) =>
      updateDeliveryMutation.mutate({
        orderId,
        driver: user,
        deliveryStatus: "accepted"
      });
    const openDelivery = (orderId) => router.push(`/tracking/${orderId}`);

    return (
      <Screen>
        <View style={{ marginTop: 18, gap: 16 }}>
          <View>
            <AppText tone="muted">Online workspace</AppText>
            <AppText weight="bold" style={{ fontSize: 30 }}>
              Ready for deliveries, {user?.name?.split(" ")[0] ?? "driver"}
            </AppText>
          </View>
          <Pressable onPress={() => router.push("/notifications")} style={{ position: "absolute", top: 0, right: 0 }}>
            <GlassCard style={{ borderRadius: 20 }}>
              <View>
                <Ionicons name="notifications-outline" size={20} color={colors.text} />
                {openJobs.length || activeJobs.length ? (
                  <View style={{ position: "absolute", top: -8, right: -8, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: "#C92A4B", alignItems: "center", justifyContent: "center", paddingHorizontal: 5 }}>
                    <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 10 }}>{openJobs.length + activeJobs.length}</AppText>
                  </View>
                ) : null}
              </View>
            </GlassCard>
          </Pressable>

          <GlassCard>
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
                <View style={{ width: "47%", borderRadius: 12, padding: 14, backgroundColor: "rgba(13,142,111,0.1)" }}>
                  <AppText tone="muted">Active jobs</AppText>
                  <AppText weight="bold" style={{ fontSize: 18 }}>{activeJobs.length}</AppText>
                </View>
                <View style={{ width: "47%", borderRadius: 12, padding: 14, backgroundColor: "rgba(13,142,111,0.1)" }}>
                  <AppText tone="muted">Available</AppText>
                  <AppText weight="bold" style={{ fontSize: 18 }}>{openJobs.length}</AppText>
                </View>
                <View style={{ width: "47%", borderRadius: 12, padding: 14, backgroundColor: "rgba(13,142,111,0.1)" }}>
                  <AppText tone="muted">Completed</AppText>
                  <AppText weight="bold" style={{ fontSize: 18 }}>{completedJobs.length}</AppText>
                </View>
                <View style={{ width: "47%", borderRadius: 12, padding: 14, backgroundColor: "rgba(13,142,111,0.1)" }}>
                  <AppText tone="muted">Cash due</AppText>
                  <AppText weight="bold" style={{ fontSize: 18 }}>LSL {cashToCollect.toFixed(2)}</AppText>
                </View>
              </View>
            </View>
          </GlassCard>

          {activeJobs.length ? (
            <>
              <SectionHeader title="Active deliveries" action="Open route" />
              {activeJobs.slice(0, 2).map((order) => (
                <Pressable key={order.id} onPress={() => openDelivery(order.id)}>
                  <GlassCard style={{ borderRadius: 26 }}>
                    <View style={{ gap: 12 }}>
                      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                        <View style={{ flex: 1 }}>
                          <AppText weight="bold" style={{ fontSize: 17 }}>Order {order.id}</AppText>
                          <AppText tone="muted">{order.customerName} - {order.items?.length ?? 0} items</AppText>
                        </View>
                        <View style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: "rgba(11,79,179,0.12)" }}>
                          <AppText style={{ color: colors.primary, fontSize: 12 }}>{order.deliveryStatus}</AppText>
                        </View>
                      </View>
                      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
                        <AppText tone="muted">ETA {order.eta ?? "25 min"}</AppText>
                        <AppText weight="bold">LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
                      </View>
                      <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                        <Ionicons name="navigate-outline" size={18} color={colors.secondary} />
                        <AppText tone="accent">Open live route</AppText>
                      </View>
                    </View>
                  </GlassCard>
                </Pressable>
              ))}
            </>
          ) : null}

          <SectionHeader title="Available deliveries" />
          {openJobs.length ? (
            openJobs.map((order) => (
              <GlassCard key={order.id}>
                <View style={{ gap: 12 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                    <View style={{ flex: 1 }}>
                      <AppText weight="bold">Order {order.id}</AppText>
                      <AppText tone="muted">{order.customerName} - {order.items?.length ?? 0} items</AppText>
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <AppText weight="bold">LSL {Number(order.total ?? 0).toFixed(2)}</AppText>
                      <AppText tone="muted" style={{ fontSize: 12 }}>{order.paymentMethod}</AppText>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                    <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: "rgba(13,142,111,0.12)" }}>
                      <AppText style={{ color: colors.secondary, fontSize: 12 }}>{order.paymentStatus}</AppText>
                    </View>
                    <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: "rgba(11,79,179,0.12)" }}>
                      <AppText style={{ color: colors.primary, fontSize: 12 }}>Ready for pickup</AppText>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", gap: 12 }}>
                    <Pressable onPress={() => acceptOrder(order.id)} style={{ flex: 1 }}>
                      <View style={{ borderRadius: 16, paddingVertical: 12, alignItems: "center", backgroundColor: colors.primary }}>
                        <AppText weight="bold" style={{ color: "#FFFFFF" }}>
                          {updateDeliveryMutation.isPending ? "Updating..." : "Accept"}
                        </AppText>
                      </View>
                    </Pressable>
                    <Pressable onPress={() => openDelivery(order.id)} style={{ flex: 1 }}>
                      <View style={{ borderRadius: 16, paddingVertical: 12, alignItems: "center", backgroundColor: colors.cardStrong, borderWidth: 1, borderColor: colors.border }}>
                        <AppText weight="bold">View</AppText>
                      </View>
                    </Pressable>
                  </View>
                </View>
              </GlassCard>
            ))
          ) : (
            <GlassCard>
              <AppText weight="bold">No delivery requests right now.</AppText>
              <AppText tone="muted">New paid or cash-on-delivery orders will appear here from Firestore.</AppText>
            </GlassCard>
          )}
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{ marginTop: 8, marginBottom: 18, gap: 14 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View />
          <Pressable onPress={() => router.push("/notifications")}>
            <GlassCard style={{ borderRadius: 20 }}>
              <View>
                <Ionicons name="notifications-outline" size={20} color={colors.text} />
                {customerNotificationCount ? (
                  <View style={{ position: "absolute", top: -8, right: -8, minWidth: 18, height: 18, borderRadius: 9, backgroundColor: "#C92A4B", alignItems: "center", justifyContent: "center", paddingHorizontal: 5 }}>
                    <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 10 }}>{customerNotificationCount}</AppText>
                  </View>
                ) : null}
              </View>
            </GlassCard>
          </Pressable>
        </View>

        <GlassCard style={{ borderRadius: 24 }}>
          <View style={{ gap: 14 }}>
            <Pressable onPress={() => setTrackOrderOpen((value) => !value)}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View style={{ width: 48, height: 48, borderRadius: 18, backgroundColor: "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name="navigate-outline" size={24} color={colors.primary} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <AppText weight="bold" style={{ fontSize: 18 }}>Track order</AppText>
                  <AppText tone="muted" style={{ fontSize: 12 }}>
                    {trackOrderOpen ? "Delivery, tracking, and location options" : "Tap to view delivery and location options"}
                  </AppText>
                </View>
                <Ionicons name={trackOrderOpen ? "chevron-up" : "chevron-down"} size={22} color={colors.textMuted} />
              </View>
            </Pressable>

            {trackOrderOpen ? (
              <>
                <View style={{ height: 1, backgroundColor: colors.border }} />
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <View style={{ flex: 1 }}>
                    <AppText tone="muted">{language === "st" ? "Phano e eang ho" : "Delivering to"}</AppText>
                    <AppText weight="bold">Maseru West, Ha Abia</AppText>
                  </View>
                  <View style={{ backgroundColor: "rgba(11,79,179,0.12)", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}>
                    <AppText style={{ color: colors.primary }}>{lowDataMode ? "Low data" : "Express"}</AppText>
                  </View>
                </View>
                <View style={{ height: 1, backgroundColor: colors.border }} />
                <Pressable onPress={() => latestCustomerOrder ? router.push(`/tracking/${latestCustomerOrder.id}`) : router.push("/(tabs)/orders")}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <View style={{ width: 48, height: 48, borderRadius: 18, backgroundColor: "rgba(13,142,111,0.14)", alignItems: "center", justifyContent: "center" }}>
                      <Ionicons name={latestCustomerOrder ? "checkmark-done-outline" : "cube-outline"} size={24} color={colors.secondary} />
                    </View>
                    <View style={{ flex: 1, gap: 4 }}>
                      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                        <AppText weight="bold">{latestCustomerOrder ? "Order delivered" : "No recent order"}</AppText>
                        <View style={{ borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: "rgba(13,142,111,0.14)" }}>
                          <AppText style={{ color: colors.secondary, fontSize: 12 }}>{latestCustomerOrder?.deliveryStatus ?? "Ready"}</AppText>
                        </View>
                      </View>
                      <AppText tone="muted">{latestCustomerOrder ? `Order #${latestCustomerOrder.id}` : "Start an order from nearby stores."}</AppText>
                      <AppText tone="muted" style={{ fontSize: 12 }}>{latestCustomerOrder?.status ?? "Track your latest delivery here."}</AppText>
                    </View>
                    <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
                  </View>
                </Pressable>
                <View style={{ height: 1, backgroundColor: colors.border }} />
                <Pressable onPress={requestLocation}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <View style={{ width: 48, height: 48, borderRadius: 18, backgroundColor: "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
                      <Ionicons name={locationStatus === "ready" ? "navigate" : "location-outline"} size={24} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1, gap: 4 }}>
                      <AppText weight="bold">
                        {locationStatus === "ready" ? "Using your phone location" : locationStatus === "loading" ? "Finding nearest stores..." : "Use phone location"}
                      </AppText>
                      <AppText tone="muted" style={{ fontSize: 12 }}>
                        {locationStatus === "ready" ? "Stores are sorted by closest branch." : "Allow location to calculate the closest supermarket, pharmacy, and catalogue stores."}
                      </AppText>
                    </View>
                    <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
                  </View>
                </Pressable>
              </>
            ) : null}
          </View>
        </GlassCard>

        <SearchBar
          onPress={() => router.push("/search")}
          placeholder={language === "st" ? "Batla mabenkele kapa lihlahisoa" : "Search stores, medicine, fruit, meat..."}
        />
      </View>

      <SectionHeader title="Catalogues & deals" action="View all" />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between", marginBottom: 18 }}>
        {savingsTools.slice(0, 8).map((tool) => (
          <Pressable key={tool.id} onPress={() => router.push(tool.href)} style={{ width: "48%" }}>
            <GlassCard style={{ minHeight: 124, borderRadius: 24 }}>
              <View style={{ gap: 8 }}>
                <Ionicons name={tool.icon} size={21} color={colors.primary} />
                <AppText weight="bold">{tool.title}</AppText>
                <AppText tone="muted" style={{ fontSize: 12 }} numberOfLines={2}>{tool.subtitle}</AppText>
              </View>
            </GlassCard>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Featured this week" action="See all" />
      <FlashList
        data={banners}
        horizontal
        estimatedItemSize={290}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <BannerCard banner={item} />}
      />

      <View style={{ marginTop: 18 }}>
        <SectionHeader title="Categories" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {categories.map((category) => (
            <Pressable key={category.id} onPress={() => setActiveCategory(category.name)}>
              <View
                style={{
                  minWidth: 96,
                  borderRadius: 14,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  alignItems: "center",
                  gap: 6,
                  backgroundColor: activeCategory === category.name ? colors.primary : colors.cardStrong,
                  borderWidth: 1,
                  borderColor: activeCategory === category.name ? colors.primary : colors.border
                }}
              >
                <Ionicons name={category.icon} size={21} color={activeCategory === category.name ? "#FFFFFF" : colors.primary} />
                <AppText style={{ textAlign: "center", fontSize: 12, color: activeCategory === category.name ? "#FFFFFF" : colors.text }}>{category.name}</AppText>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <SectionHeader title={activeCategory === "All" ? "Nearby stores" : `${activeCategory} stores`} action="Nearest first" />
        {filteredStores.map((store) => (
          <StoreCard key={store.id} store={store} />
        ))}
      </View>

      <View style={{ marginTop: 12 }}>
        <SectionHeader title={activeCategory === "All" ? "Popular deals" : `${activeCategory} catalogue`} action="Fresh picks" />
        <FlashList
          data={filteredProducts}
          horizontal
          estimatedItemSize={230}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <ProductCard product={item} />}
        />
      </View>
    </Screen>
  );
}
