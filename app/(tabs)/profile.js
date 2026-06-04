import { useMemo, useState } from "react";
import { Modal, Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useCustomerOrders, useDeliveryOrders } from "@/features/orders/useOrders";
import { clearSavedSession, saveSession } from "@/backend/auth/authService";
import { updateUserProfile } from "@/backend/firebase/firestore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

const initialsFor = (name = "Mabenkeleng User") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const MenuRow = ({ icon, label, value, onPress, destructive = false }) => {
  const { colors } = useAppTheme();
  const color = destructive ? "#C92A4B" : colors.text;

  return (
    <Pressable onPress={onPress}>
      <View style={{ minHeight: 54, flexDirection: "row", alignItems: "center", gap: 14 }}>
        <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: destructive ? "rgba(201,42,75,0.1)" : "rgba(11,79,179,0.1)" }}>
          <Ionicons name={icon} size={20} color={destructive ? "#C92A4B" : colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText weight="medium" style={{ color }}>{label}</AppText>
          {value ? <AppText tone="muted" style={{ fontSize: 12, marginTop: 2 }}>{value}</AppText> : null}
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </View>
    </Pressable>
  );
};

const StatTile = ({ label, value }) => (
  <View style={{ width: "48%", borderRadius: 16, padding: 14, backgroundColor: "rgba(11,79,179,0.08)" }}>
    <AppText tone="muted" style={{ fontSize: 12 }}>{label}</AppText>
    <AppText weight="bold" style={{ fontSize: 18, marginTop: 4 }}>{value}</AppText>
  </View>
);

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const role = useAppStore((state) => state.role);
  const user = useAppStore((state) => state.user);
  const updateUser = useAppStore((state) => state.updateUser);
  const signOut = useAppStore((state) => state.signOut);
  const themeMode = useAppStore((state) => state.themeMode);
  const toggleThemeMode = useAppStore((state) => state.toggleThemeMode);
  const { data: deliveryOrders = [] } = useDeliveryOrders();
  const { data: customerOrders = [] } = useCustomerOrders(user?.id);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    title: user?.title ?? ""
  });

  const driverOrders = useMemo(() => deliveryOrders.filter((order) => order.driver?.id === user?.id), [deliveryOrders, user?.id]);
  const completedOrders = driverOrders.filter((order) => order.deliveryStatus === "delivered");
  const pendingCash = driverOrders
    .filter((order) => order.paymentStatus === "pending_collection")
    .reduce((sum, order) => sum + Number(order.total ?? 0), 0);
  const savedDeliveryAddress = "Maseru West, Ha Abia";
  const accountMode = role === "driver" ? "Driver account" : "Customer account";

  const openEdit = () => {
    setForm({
      name: user?.name ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      title: user?.title ?? ""
    });
    setEditOpen(true);
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      const savedProfile = await updateUserProfile(user?.id, form);
      const nextUser = { ...user, ...savedProfile, role };
      updateUser(nextUser);
      await saveSession(nextUser);
      setEditOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const logout = async () => {
    await clearSavedSession();
    signOut();
    router.replace("/auth");
  };

  return (
    <Screen hideBackButton contentContainerStyle={{ paddingTop: 18 }}>
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={26} color={colors.text} />
          </Pressable>
          <AppText weight="bold" style={{ fontSize: 22 }}>My Profile</AppText>
          <Pressable onPress={openEdit}>
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </Pressable>
        </View>

        <GlassCard style={{ borderRadius: 28 }}>
          <View style={{ alignItems: "center", gap: 12 }}>
            <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
              <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 30 }}>{initialsFor(user?.name)}</AppText>
              <Pressable onPress={openEdit} style={{ position: "absolute", right: -2, bottom: 4, width: 32, height: 32, borderRadius: 16, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: colors.cardStrong }}>
                <Ionicons name="camera-outline" size={17} color="#FFFFFF" />
              </Pressable>
            </View>
            <View style={{ alignItems: "center", gap: 3 }}>
              <AppText weight="bold" style={{ fontSize: 24 }}>{user?.name ?? "Guest account"}</AppText>
              <AppText tone="muted">{user?.email ?? "No email saved"}</AppText>
              <View style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: "rgba(11,79,179,0.12)", marginTop: 4 }}>
                <AppText style={{ color: colors.primary, fontSize: 12 }}>{accountMode}</AppText>
              </View>
            </View>
            <Pressable onPress={openEdit}>
              <View style={{ borderRadius: 999, paddingHorizontal: 18, paddingVertical: 9, backgroundColor: colors.primary }}>
                <AppText weight="bold" style={{ color: "#FFFFFF" }}>Edit Profile</AppText>
              </View>
            </Pressable>
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
            {role === "driver" ? (
              <>
                <StatTile label="Assigned" value={driverOrders.length} />
                <StatTile label="Delivered" value={completedOrders.length} />
                <StatTile label="Cash due" value={`LSL ${pendingCash.toFixed(2)}`} />
                <StatTile label="Status" value="Online" />
              </>
            ) : (
              <>
                <StatTile label="Orders" value={customerOrders.length} />
                <StatTile label="Saved deals" value="Active" />
                <StatTile label="Account" value="Active" />
                <StatTile label="Theme" value={themeMode === "dark" ? "Dark" : "Light"} />
              </>
            )}
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ gap: 4 }}>
            <MenuRow icon="heart-outline" label="Favourites" value="Saved deals and preferred stores" onPress={() => router.push("/savings?section=saved")} />
            <MenuRow icon="receipt-outline" label={role === "driver" ? "Delivery jobs" : "Orders"} value={role === "driver" ? "Assigned and available deliveries" : "Receipts and live tracking"} onPress={() => router.push("/(tabs)/orders")} />
            <MenuRow icon="location-outline" label="Location" value={savedDeliveryAddress} onPress={() => router.push("/savings?section=stores")} />
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ gap: 4 }}>
            <MenuRow
              icon={themeMode === "dark" ? "moon-outline" : "sunny-outline"}
              label="Theme"
              value={themeMode === "dark" ? "Dark mode" : "Light mode"}
              onPress={toggleThemeMode}
            />
          </View>
        </GlassCard>

        <GlassCard>
          <View style={{ gap: 4 }}>
            <MenuRow icon="log-out-outline" label="Log Out" value="Return to login" destructive onPress={logout} />
          </View>
        </GlassCard>

        <AppText tone="muted" style={{ textAlign: "center", fontSize: 12 }}>App Version 1.0</AppText>
      </View>

      <Modal visible={editOpen} animationType="slide" transparent onRequestClose={() => setEditOpen(false)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.52)", justifyContent: "flex-end" }}>
          <View style={{ borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: colors.background, padding: 18, gap: 16 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <AppText weight="bold" style={{ fontSize: 24 }}>Edit Profile</AppText>
              <Pressable onPress={() => setEditOpen(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>
            {[
              ["name", "Full name"],
              ["email", "Email"],
              ["phone", "Phone number"],
              ["title", role === "driver" ? "Vehicle or title" : "Account title"]
            ].map(([field, placeholder]) => (
              <View key={field} style={{ gap: 6 }}>
                <AppText tone="muted" style={{ fontSize: 12 }}>{placeholder}</AppText>
                <TextInput
                  value={form[field]}
                  onChangeText={(value) => setForm((current) => ({ ...current, [field]: value }))}
                  placeholder={placeholder}
                  placeholderTextColor={colors.textMuted}
                  autoCapitalize={field === "email" ? "none" : "words"}
                  keyboardType={field === "email" ? "email-address" : field === "phone" ? "phone-pad" : "default"}
                  style={{
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 14,
                    paddingHorizontal: 14,
                    paddingVertical: 13,
                    color: colors.text,
                    backgroundColor: colors.cardStrong
                  }}
                />
              </View>
            ))}
            <PrimaryButton label={saving ? "Saving..." : "Save profile"} onPress={saveProfile} disabled={saving} />
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
