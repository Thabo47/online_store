import { Image, Pressable, View } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { useAppTheme } from "@/hooks/useAppTheme";

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);

export const StoreCard = ({ store }) => {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [logoFailed, setLogoFailed] = useState(false);
  const image = store.coverImage;
  const initials = store.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <Pressable onPress={() => router.push(`/store/${store.id}`)}>
      <GlassCard style={{ marginBottom: 12 }}>
        <View>
          <Image source={imageSource(image)} style={{ width: "100%", height: 126, borderRadius: 12, marginBottom: 12, backgroundColor: colors.cardStrong }} resizeMode="cover" />
          <View style={{ position: "absolute", left: 12, bottom: 24, width: 52, height: 52, borderRadius: 18, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            {store.logo && !logoFailed ? (
              <Image source={imageSource(store.logo)} onError={() => setLogoFailed(true)} style={{ width: 44, height: 44 }} resizeMode="contain" />
            ) : (
              <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: store.accent, alignItems: "center", justifyContent: "center" }}>
                <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 13 }}>
                  {initials}
                </AppText>
              </View>
            )}
          </View>
        </View>
        <View style={{ gap: 7 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <AppText weight="bold" style={{ fontSize: 17, flex: 1 }}>
              {store.name}
            </AppText>
            <View style={{ backgroundColor: store.isOpen ? "#E7FAF4" : "#F3F4F6", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 }}>
              <AppText style={{ color: store.isOpen ? "#0D8E6F" : colors.textMuted, fontSize: 12 }}>{store.isOpen ? "Open" : "Closed"}</AppText>
            </View>
          </View>
          <AppText tone="muted">{store.category}</AppText>
          {store.nearestBranch ? <AppText tone="muted">Nearest: {store.nearestBranch.name}</AppText> : null}
          <View style={{ flexDirection: "row", gap: 12, flexWrap: "wrap" }}>
            <AppText tone="muted">Rating {store.rating}</AppText>
            <AppText tone="muted">LSL {store.deliveryFee}</AppText>
            <AppText tone="muted">{store.deliveryTime}</AppText>
            <AppText tone="muted">{store.distance}</AppText>
          </View>
          <View style={{ position: "absolute", top: -44, right: 10, backgroundColor: store.accent, width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" }}>
            <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
          </View>
        </View>
      </GlassCard>
    </Pressable>
  );
};
