import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "@/components/ui/AppText";
import { GlassCard } from "@/components/ui/GlassCard";
import { getCurrentDeviceLocation } from "@/backend/location/deviceLocation";
import { useAppStore } from "@/store/appStore";
import { useAppTheme } from "@/hooks/useAppTheme";

export const LocationPermissionCard = () => {
  const { colors } = useAppTheme();
  const locationStatus = useAppStore((state) => state.locationStatus);
  const setUserLocation = useAppStore((state) => state.setUserLocation);
  const setLocationStatus = useAppStore((state) => state.setLocationStatus);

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

  const label = locationStatus === "ready"
    ? "Using your phone location"
    : locationStatus === "loading"
      ? "Finding nearest stores..."
      : locationStatus === "denied"
        ? "Location permission denied"
        : "Use phone location";

  const subtitle = locationStatus === "ready"
    ? "Stores are sorted by the closest branch to you."
    : "Allow location to calculate the closest supermarket, pharmacy, and catalogue stores.";

  return (
    <Pressable onPress={requestLocation}>
      <GlassCard style={{ borderRadius: 24 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(11,79,179,0.12)", alignItems: "center", justifyContent: "center" }}>
            <Ionicons name={locationStatus === "ready" ? "navigate" : "location-outline"} size={21} color={colors.primary} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <AppText weight="bold">{label}</AppText>
            <AppText tone="muted" style={{ fontSize: 12 }}>{subtitle}</AppText>
          </View>
        </View>
      </GlassCard>
    </Pressable>
  );
};
