import { useMemo, useState } from "react";
import { Image, Linking, Modal, Pressable, Share, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { StoreCard } from "@/components/cards/StoreCard";
import { LocationPermissionCard } from "@/components/location/LocationPermissionCard";
import { coupons, savingsTools } from "@/constants/mockData";
import { useProducts } from "@/features/products/useProducts";
import { useNearestStores } from "@/features/stores/useNearestStores";
import { useAppStore } from "@/store/appStore";
import { useAppTheme } from "@/hooks/useAppTheme";

const SectionTitle = ({ title, subtitle }) => (
  <View style={{ gap: 4 }}>
    <AppText weight="bold" style={{ fontSize: 21 }}>{title}</AppText>
    {subtitle ? <AppText tone="muted">{subtitle}</AppText> : null}
  </View>
);

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);
const tileStyle = { width: "48%" };
const catalogueDates = [
  "31 May 2026",
  "28 May 2026",
  "24 May 2026",
  "20 May 2026",
  "17 May 2026",
  "13 May 2026",
  "10 May 2026",
  "06 May 2026",
  "03 May 2026",
  "29 Apr 2026",
  "26 Apr 2026",
  "22 Apr 2026"
];

export default function SavingsScreen() {
  const router = useRouter();
  const { section = "all" } = useLocalSearchParams();
  const { colors } = useAppTheme();
  const [selectedCatalogue, setSelectedCatalogue] = useState(null);
  const stores = useNearestStores();
  const { data: products = [] } = useProducts();
  const cart = useAppStore((state) => state.cart);
  const favorites = useAppStore((state) => state.favorites);
  const notifications = useAppStore((state) => state.notifications);
  const appliedCoupon = useAppStore((state) => state.appliedCoupon);
  const applyCoupon = useAppStore((state) => state.applyCoupon);
  const updateQuantity = useAppStore((state) => state.updateQuantity);

  const favoriteProducts = products.filter((product) => favorites.includes(product.id));
  const shoppingList = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { ...product, quantity: item.quantity, subtotal: product.price * item.quantity } : null;
    })
    .filter(Boolean);
  const trendingProducts = useMemo(
    () => products.filter((product) => product.tags?.length).sort((a, b) => (b.tags?.length ?? 0) - (a.tags?.length ?? 0)).slice(0, 8),
    [products]
  );
  const nearbyStores = stores.slice(0, 4);
  const cartTotal = shoppingList.reduce((sum, item) => sum + item.subtotal, 0);
  const catalogueItems = useMemo(
    () =>
      stores
        .flatMap((store) =>
          (store.sections ?? []).flatMap((storeSection) =>
            (storeSection.catalogImages ?? []).map((catalogue) => ({
              ...catalogue,
              storeName: store.name,
              accent: storeSection.accent ?? store.accent,
              sectionName: storeSection.name
            }))
          )
        )
        .map((catalogue, index) => ({
          ...catalogue,
          date: catalogueDates[index % catalogueDates.length],
          sortIndex: index
        }))
        .sort((a, b) => a.sortIndex - b.sortIndex),
    [stores]
  );

  const showSection = (name) => section === "all" || section === name;

  return (
    <Screen contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18 }}>
      <View style={{ gap: 20 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
          <View style={{ flex: 1 }}>
            <AppText tone="muted">Savings centre</AppText>
            <AppText weight="bold" style={{ fontSize: 30 }}>Deals, catalogues, lists</AppText>
          </View>
          <Pressable onPress={() => router.push("/search")}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="search" size={23} color="#FFFFFF" />
            </View>
          </Pressable>
        </View>

        {showSection("all") ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
            {savingsTools.map((tool) => (
              <Pressable key={tool.id} onPress={() => router.push(tool.href)} style={tileStyle}>
                <GlassCard contentStyle={{ padding: 14 }} style={{ minHeight: 136, borderRadius: 24 }}>
                  <View style={{ gap: 9 }}>
                    <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
                      <Ionicons name={tool.icon} size={20} color={colors.primary} />
                    </View>
                    <AppText weight="bold">{tool.title}</AppText>
                    <AppText tone="muted" style={{ fontSize: 12 }} numberOfLines={3}>{tool.subtitle}</AppText>
                  </View>
                </GlassCard>
              </Pressable>
            ))}
          </View>
        ) : null}

        {showSection("catalogues") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Catalogues by date" subtitle="All current catalogue pages, newest first." />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
              {catalogueItems.map((catalogue, index) => (
                <Pressable key={`${catalogue.storeName}-${catalogue.title}-${index}`} onPress={() => setSelectedCatalogue(catalogue)} style={tileStyle}>
                  <GlassCard contentStyle={{ padding: 12 }} style={{ borderRadius: 24 }}>
                    <View style={{ gap: 10 }}>
                      <Image
                        source={imageSource(catalogue.image)}
                        style={{ width: "100%", height: 158, borderRadius: 18, backgroundColor: colors.cardStrong }}
                        resizeMode="contain"
                      />
                      <View style={{ gap: 4 }}>
                        <AppText weight="bold" numberOfLines={2}>{catalogue.title}</AppText>
                        <AppText tone="muted" style={{ fontSize: 12 }} numberOfLines={1}>{catalogue.storeName}</AppText>
                        <View style={{ alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: catalogue.accent }}>
                          <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 11 }}>{catalogue.date}</AppText>
                        </View>
                      </View>
                    </View>
                  </GlassCard>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        {showSection("coupons") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Online coupons" subtitle="Tap one to apply it to checkout." />
            {coupons.map((coupon) => (
              <Pressable key={coupon.id} onPress={() => applyCoupon(coupon)}>
                <GlassCard style={{ borderRadius: 24 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                    <View style={{ flex: 1, gap: 6 }}>
                      <AppText weight="bold">{coupon.title}</AppText>
                      <AppText tone="muted">{coupon.description}</AppText>
                      <AppText tone="accent">{coupon.code}</AppText>
                    </View>
                    <View style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: appliedCoupon?.id === coupon.id ? colors.secondary : colors.primary }}>
                      <AppText weight="bold" style={{ color: "#FFFFFF" }}>{appliedCoupon?.id === coupon.id ? "Applied" : `LSL ${coupon.discount}`}</AppText>
                    </View>
                  </View>
                </GlassCard>
              </Pressable>
            ))}
          </View>
        ) : null}

        {showSection("saved") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Saved deals" subtitle="Heart offers from product cards to keep them here." />
            {favoriteProducts.length ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
                {favoriteProducts.map((product) => <ProductCard key={product.id} product={product} compact grid />)}
              </View>
            ) : (
              <GlassCard><AppText tone="muted">No saved deals yet. Tap the heart on any offer.</AppText></GlassCard>
            )}
          </View>
        ) : null}

        {showSection("list") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Shopping list" subtitle={`Current list total: LSL ${cartTotal.toFixed(2)}`} />
            {shoppingList.length ? shoppingList.map((item) => (
              <GlassCard key={item.id}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <View style={{ flex: 1, gap: 5 }}>
                    <AppText weight="bold">{item.name}</AppText>
                    <AppText tone="muted">{item.quantity} x LSL {item.price.toFixed(2)}</AppText>
                  </View>
                  <Pressable onPress={() => updateQuantity(item.id, 0)}>
                    <AppText tone="accent">Remove</AppText>
                  </Pressable>
                </View>
              </GlassCard>
            )) : (
              <GlassCard><AppText tone="muted">Your shopping list is empty. Add deals from catalogues or search.</AppText></GlassCard>
            )}
          </View>
        ) : null}

        {showSection("alerts") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Notifications" subtitle="Inbox for deal reminders and expiring catalogues." />
            {notifications.map((notification) => (
              <GlassCard key={notification}>
                <AppText>{notification}</AppText>
              </GlassCard>
            ))}
          </View>
        ) : null}

        {showSection("stores") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Nearby stores" subtitle="Tap a store for catalogues, maps, and open-hour details." />
            <LocationPermissionCard />
            {nearbyStores.map((store) => <StoreCard key={store.id} store={store} />)}
          </View>
        ) : null}

        {showSection("trending") ? (
          <View style={{ gap: 12 }}>
            <SectionTitle title="Trending offers" subtitle="Popular promotions sorted first." />
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
              {trendingProducts.map((product) => <ProductCard key={product.id} product={product} compact grid />)}
            </View>
          </View>
        ) : null}

        {showSection("share") ? (
          <GlassCard>
            <Pressable onPress={() => Share.share({ message: "My Mabenkeleng shopping list is ready." })}>
              <AppText weight="bold">Share shopping list</AppText>
            </Pressable>
          </GlassCard>
        ) : null}

        <Pressable onPress={() => Linking.openURL("https://www.google.com/maps/search/supermarkets+near+Maseru")}>
          <GlassCard style={{ borderRadius: 24 }}>
            <AppText weight="bold">Open nearby stores on map</AppText>
            <AppText tone="muted" style={{ marginTop: 6 }}>Find nearby branches, distances, and store areas.</AppText>
          </GlassCard>
        </Pressable>
      </View>

      <Modal visible={Boolean(selectedCatalogue)} transparent animationType="fade" onRequestClose={() => setSelectedCatalogue(null)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.72)", justifyContent: "center", padding: 18 }}>
          <GlassCard style={{ borderRadius: 28 }}>
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <AppText weight="bold" style={{ fontSize: 18 }} numberOfLines={1}>{selectedCatalogue?.title}</AppText>
                  <AppText tone="muted">{selectedCatalogue?.storeName} - {selectedCatalogue?.date}</AppText>
                </View>
                <Pressable onPress={() => setSelectedCatalogue(null)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
              </View>
              {selectedCatalogue ? (
                <Image source={imageSource(selectedCatalogue.image)} style={{ width: "100%", height: 460, borderRadius: 22, backgroundColor: colors.cardStrong }} resizeMode="contain" />
              ) : null}
            </View>
          </GlassCard>
        </View>
      </Modal>
    </Screen>
  );
}
