import { useMemo, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useConfirmPayment, useCreateOrder } from "@/features/orders/useOrders";
import { useProducts } from "@/features/products/useProducts";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

const paymentOptions = [
  { id: "mpesa", label: "M-Pesa", provider: "Vodacom" },
  { id: "ecocash", label: "EcoCash", provider: "Econet" },
  { id: "card", label: "Card", provider: "Bank" },
  { id: "cash", label: "Cash", provider: "Pay on arrival" }
];

const mobileMoneyMethods = ["mpesa", "ecocash"];
const cardPaymentMethod = "card";

const normalizeLesothoMobile = (value = "") => {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("266") ? digits.slice(3) : digits;
};

const normalizeAccountNumber = (value = "") => value.replace(/\D/g, "");
const isValidLesothoMobile = (value) => /^[56]\d{7}$/.test(normalizeLesothoMobile(value));
const isValidPaymentPin = (value) => /^\d{4,6}$/.test(value);
const isValidAccountNumber = (value) => /^\d{8,19}$/.test(normalizeAccountNumber(value));

export default function CheckoutScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [mobileNumber, setMobileNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [paymentPin, setPaymentPin] = useState("");
  const [formError, setFormError] = useState("");
  const cart = useAppStore((state) => state.cart);
  const user = useAppStore((state) => state.user);
  const appliedCoupon = useAppStore((state) => state.appliedCoupon);
  const clearCart = useAppStore((state) => state.clearCart);
  const { data: products = [] } = useProducts();
  const createOrderMutation = useCreateOrder();
  const confirmPaymentMutation = useConfirmPayment();

  const totals = useMemo(() => {
    const items = cart
      .map((cartItem) => {
        const product = products.find((entry) => entry.id === cartItem.productId);

        if (!product) {
          return null;
        }

        const price = Number(product.price) || 0;
        const quantity = Number(cartItem.quantity) || 1;
        return { ...product, quantity, subtotal: price * quantity };
      })
      .filter(Boolean);
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const deliveryFee = subtotal > 0 ? 22 : 0;
    const serviceFee = subtotal > 0 ? 8.5 : 0;
    const tip = subtotal > 0 ? 12 : 0;
    const discount = subtotal > 0 ? appliedCoupon?.discount ?? 0 : 0;
    const total = Math.max(0, subtotal + deliveryFee + serviceFee + tip - discount);

    return { items, subtotal, deliveryFee, serviceFee, tip, discount, total };
  }, [appliedCoupon, cart, products]);

  const placeOrder = async () => {
    setFormError("");

    if (mobileMoneyMethods.includes(paymentMethod)) {
      if (!isValidLesothoMobile(mobileNumber)) {
        setFormError("Enter a valid Lesotho mobile number, for example 58123456 or +266 58123456.");
        return;
      }

      if (!isValidPaymentPin(paymentPin)) {
        setFormError("Enter a valid mobile money PIN with 4 to 6 digits.");
        return;
      }
    }

    if (paymentMethod === cardPaymentMethod) {
      if (!isValidAccountNumber(accountNumber)) {
        setFormError("Enter a valid card/account number with 8 to 19 digits.");
        return;
      }

      if (!isValidPaymentPin(paymentPin)) {
        setFormError("Enter a valid card PIN with 4 to 6 digits.");
        return;
      }
    }

    const order = await createOrderMutation.mutateAsync({
      user,
      cart,
      catalogProducts: products,
      coupon: appliedCoupon,
      paymentMethod,
      paymentDetails: {
        mobileNumber: mobileMoneyMethods.includes(paymentMethod) ? `+266${normalizeLesothoMobile(mobileNumber)}` : "",
        accountNumber: paymentMethod === cardPaymentMethod ? normalizeAccountNumber(accountNumber) : "",
        pin: mobileMoneyMethods.includes(paymentMethod) || paymentMethod === cardPaymentMethod ? paymentPin : ""
      }
    });

    clearCart();
    router.replace(`/tracking/${order.id}`);
  };

  return (
    <Screen>
      <View style={{ marginVertical: 18, gap: 16 }}>
        <AppText weight="bold" style={{ fontSize: 30 }}>
          Checkout
        </AppText>
        <GlassCard>
          <View style={{ gap: 12 }}>
            <AppText weight="bold">Payment options</AppText>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
              {paymentOptions.map((option) => {
                const active = paymentMethod === option.id;

                return (
                  <Pressable key={option.id} onPress={() => setPaymentMethod(option.id)}>
                    <View
                      style={{
                        borderRadius: 999,
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        backgroundColor: active ? colors.primary : colors.cardStrong,
                        borderWidth: 1,
                        borderColor: active ? colors.primary : colors.border
                      }}
                    >
                      <AppText weight="medium" style={{ color: active ? "#FFFFFF" : colors.text }}>{option.label}</AppText>
                      <AppText style={{ color: active ? "rgba(255,255,255,0.78)" : colors.textMuted, fontSize: 11 }}>{option.provider}</AppText>
                    </View>
                  </Pressable>
                );
              })}
            </View>
            {mobileMoneyMethods.includes(paymentMethod) ? (
              <View style={{ gap: 10 }}>
                <AppText tone="muted">
                  {paymentMethod === "ecocash" ? "Enter your Econet EcoCash number and PIN." : "Enter your Vodacom M-Pesa number and PIN."}
                </AppText>
                <TextInput
                  value={mobileNumber}
                  onChangeText={setMobileNumber}
                  keyboardType="phone-pad"
                  placeholder="Lesotho mobile number"
                  placeholderTextColor={colors.textMuted}
                  style={{
                    backgroundColor: colors.cardStrong,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    color: colors.text
                  }}
                />
                <TextInput
                  value={paymentPin}
                  onChangeText={setPaymentPin}
                  keyboardType="number-pad"
                  placeholder="Mobile money PIN"
                  placeholderTextColor={colors.textMuted}
                  secureTextEntry
                  maxLength={6}
                  style={{
                    backgroundColor: colors.cardStrong,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    color: colors.text
                  }}
                />
              </View>
            ) : paymentMethod === cardPaymentMethod ? (
              <View style={{ gap: 10 }}>
                <AppText tone="muted">Enter your card/account number and PIN. The card payment will be completed when the order arrives.</AppText>
                <TextInput
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  keyboardType="number-pad"
                  placeholder="Card or account number"
                  placeholderTextColor={colors.textMuted}
                  maxLength={23}
                  style={{
                    backgroundColor: colors.cardStrong,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    color: colors.text
                  }}
                />
                <TextInput
                  value={paymentPin}
                  onChangeText={setPaymentPin}
                  keyboardType="number-pad"
                  placeholder="Card PIN"
                  placeholderTextColor={colors.textMuted}
                  secureTextEntry
                  maxLength={6}
                  style={{
                    backgroundColor: colors.cardStrong,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colors.border,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    color: colors.text
                  }}
                />
              </View>
            ) : (
              <AppText tone="muted">Cash will be collected when the order arrives.</AppText>
            )}
            {formError ? <AppText tone="accent">{formError}</AppText> : null}
            <AppText weight="bold">Coupon</AppText>
            <AppText tone="muted">{appliedCoupon ? `${appliedCoupon.code} saves LSL ${appliedCoupon.discount.toFixed(2)}.` : "No coupon applied yet. Open the savings hub to add one."}</AppText>
            <AppText weight="bold">Order total</AppText>
            <AppText tone="muted">Items: {totals.items.length}</AppText>
            <AppText>Subtotal: LSL {totals.subtotal.toFixed(2)}</AppText>
            <AppText>Delivery fee: LSL {totals.deliveryFee.toFixed(2)}</AppText>
            <AppText>Service fee: LSL {totals.serviceFee.toFixed(2)}</AppText>
            <AppText>Driver tip: LSL {totals.tip.toFixed(2)}</AppText>
            <AppText weight="bold">Total: LSL {totals.total.toFixed(2)}</AppText>
          </View>
        </GlassCard>
        {createOrderMutation.isError ? (
          <GlassCard>
            <AppText tone="accent">{createOrderMutation.error?.message ?? "Could not place order."}</AppText>
          </GlassCard>
        ) : null}
        <PrimaryButton
          label={createOrderMutation.isPending || confirmPaymentMutation.isPending ? "Processing..." : "Place order"}
          onPress={placeOrder}
          disabled={!totals.items.length || createOrderMutation.isPending || confirmPaymentMutation.isPending}
        />
      </View>
    </Screen>
  );
}
