import { Image, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useProducts } from "@/features/products/useProducts";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);

const SummaryRow = ({ label, value, strong = false }) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
    <AppText tone={strong ? "default" : "muted"} weight={strong ? "bold" : "regular"}>{label}</AppText>
    <AppText weight={strong ? "bold" : "medium"}>{value}</AppText>
  </View>
);

export default function CartScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const cart = useAppStore((state) => state.cart);
  const appliedCoupon = useAppStore((state) => state.appliedCoupon);
  const updateQuantity = useAppStore((state) => state.updateQuantity);
  const { data: products = [], isLoading } = useProducts();

  const lineItems = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) {
      return null;
    }

    const price = Number(product.price) || 0;
    return { ...product, quantity: item.quantity, subtotal: price * item.quantity };
  }).filter(Boolean);

  const subtotal = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryFee = subtotal > 0 ? 22 : 0;
  const serviceFee = subtotal > 0 ? 8.5 : 0;
  const tip = subtotal > 0 ? 12 : 0;
  const discount = subtotal > 0 ? appliedCoupon?.discount ?? 0 : 0;
  const total = Math.max(0, subtotal + deliveryFee + serviceFee + tip - discount);
  const totalItems = lineItems.reduce((sum, item) => sum + item.quantity, 0);
  const storeCount = new Set(lineItems.map((item) => item.storeId).filter(Boolean)).size;

  return (
    <Screen>
      <View style={{ marginVertical: 18, gap: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <View>
            <AppText tone="muted">Basket</AppText>
            <AppText weight="bold" style={{ fontSize: 30 }}>Your cart</AppText>
          </View>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
            <Ionicons name="basket" size={23} color="#FFFFFF" />
          </View>
        </View>

        <GlassCard>
          <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
            <View>
              <AppText weight="bold">{totalItems} items</AppText>
              <AppText tone="muted">{storeCount || 0} store{storeCount === 1 ? "" : "s"} in this basket</AppText>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <AppText tone="muted">Estimated total</AppText>
              <AppText weight="bold" style={{ fontSize: 20 }}>LSL {total.toFixed(2)}</AppText>
            </View>
          </View>
        </GlassCard>

        {isLoading ? (
          <GlassCard>
            <AppText weight="medium">Loading shop products...</AppText>
            <AppText tone="muted" style={{ marginTop: 8 }}>Your cart will refresh with live shop items.</AppText>
          </GlassCard>
        ) : lineItems.length === 0 ? (
          <GlassCard>
            <View style={{ alignItems: "center", gap: 12, paddingVertical: 14 }}>
              <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(11,79,179,0.1)", alignItems: "center", justifyContent: "center" }}>
                <Ionicons name="cart-outline" size={34} color={colors.primary} />
              </View>
              <AppText weight="bold" style={{ fontSize: 20 }}>Your basket is empty.</AppText>
              <AppText tone="muted" style={{ textAlign: "center" }}>Add groceries, pharmacy essentials, or catalogue deals from nearby stores.</AppText>
              <PrimaryButton label="Browse stores" onPress={() => router.push("/(tabs)/store")} style={{ alignSelf: "stretch" }} />
            </View>
          </GlassCard>
        ) : (
          lineItems.map((item) => (
            <GlassCard key={item.id} style={{ borderRadius: 24 }}>
              <View style={{ flexDirection: "row", gap: 14 }}>
                <Image
                  source={imageSource(item.image)}
                  style={{ width: 72, height: 72, borderRadius: 18, backgroundColor: colors.cardStrong }}
                  resizeMode="contain"
                />
                <View style={{ flex: 1, gap: 7 }}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 10 }}>
                    <View style={{ flex: 1 }}>
                      <AppText weight="bold" numberOfLines={2}>{item.name}</AppText>
                      <AppText tone="muted" style={{ fontSize: 12 }}>{item.category} | {item.unit}</AppText>
                    </View>
                    <Pressable onPress={() => updateQuantity(item.id, 0)}>
                      <Ionicons name="trash-outline" size={20} color="#C92A4B" />
                    </Pressable>
                  </View>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <AppText weight="bold">LSL {Number(item.price ?? 0).toFixed(2)}</AppText>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: colors.cardStrong, borderRadius: 999, padding: 6 }}>
                      <Pressable onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Ionicons name="remove-circle" size={24} color={colors.primary} />
                      </Pressable>
                      <AppText weight="bold">{item.quantity}</AppText>
                      <Pressable onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Ionicons name="add-circle" size={24} color={colors.primary} />
                      </Pressable>
                    </View>
                  </View>
                  <AppText tone="muted" style={{ fontSize: 12 }}>Line total: LSL {item.subtotal.toFixed(2)}</AppText>
                </View>
              </View>
            </GlassCard>
          ))
        )}

        <GlassCard>
          <View style={{ gap: 12 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View>
                <AppText weight="bold" style={{ fontSize: 18 }}>Savings and delivery</AppText>
                <AppText tone="muted">Coupons, tips, payment, and delivery fees.</AppText>
              </View>
              <Ionicons name="pricetag-outline" size={24} color={colors.primary} />
            </View>
            <SummaryRow label="Subtotal" value={`LSL ${subtotal.toFixed(2)}`} />
            <SummaryRow label="Delivery fee" value={`LSL ${deliveryFee.toFixed(2)}`} />
            <SummaryRow label="Service fee" value={`LSL ${serviceFee.toFixed(2)}`} />
            <SummaryRow label="Driver tip" value={`LSL ${tip.toFixed(2)}`} />
            <SummaryRow label="Coupon" value={appliedCoupon ? `${appliedCoupon.code} - LSL ${discount.toFixed(2)}` : "None"} />
            <View style={{ height: 1, backgroundColor: colors.border }} />
            <SummaryRow label="Total" value={`LSL ${total.toFixed(2)}`} strong />
          </View>
        </GlassCard>

        <View style={{ flexDirection: "row", gap: 12 }}>
          <Pressable onPress={() => router.push("/savings?section=coupons")} style={{ flex: 1 }}>
            <GlassCard style={{ borderRadius: 20 }}>
              <View style={{ alignItems: "center", gap: 8 }}>
                <Ionicons name="ticket-outline" size={24} color={colors.primary} />
                <AppText weight="bold" style={{ textAlign: "center" }}>Coupons</AppText>
              </View>
            </GlassCard>
          </Pressable>
          <Pressable onPress={() => router.push("/savings?section=list")} style={{ flex: 1 }}>
            <GlassCard style={{ borderRadius: 20 }}>
              <View style={{ alignItems: "center", gap: 8 }}>
                <Ionicons name="list-outline" size={24} color={colors.primary} />
                <AppText weight="bold" style={{ textAlign: "center" }}>List</AppText>
              </View>
            </GlassCard>
          </Pressable>
        </View>

        <PrimaryButton label="Proceed to checkout" onPress={() => router.push("/checkout")} disabled={!lineItems.length} />
      </View>
    </Screen>
  );
}
