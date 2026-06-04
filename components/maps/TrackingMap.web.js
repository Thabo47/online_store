import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "@/components/ui/AppText";
import { useAppTheme } from "@/hooks/useAppTheme";

const formatPoint = (point) => `${point.latitude.toFixed(4)}, ${point.longitude.toFixed(4)}`;

export const TrackingMap = ({ destination, driverLocation }) => {
  const { colors } = useAppTheme();

  return (
    <View
      style={{
        height: 320,
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: colors.cardStrong,
        position: "relative"
      }}
    >
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#EAF4EF" }} />
      <View style={{ position: "absolute", left: 24, right: 24, top: 36, bottom: 36 }}>
        <View style={{ position: "absolute", left: 0, right: 0, top: 72, height: 2, backgroundColor: "rgba(11,79,179,0.16)" }} />
        <View style={{ position: "absolute", left: 22, right: 28, top: 126, height: 2, backgroundColor: "rgba(11,79,179,0.16)" }} />
        <View style={{ position: "absolute", left: 12, top: 18, width: 72, height: 72, borderRadius: 36, backgroundColor: "rgba(13,142,111,0.14)" }} />
        <View style={{ position: "absolute", right: 18, bottom: 18, width: 96, height: 96, borderRadius: 48, backgroundColor: "rgba(11,79,179,0.12)" }} />
        <View
          style={{
            position: "absolute",
            left: 58,
            right: 62,
            top: 94,
            height: 4,
            borderRadius: 99,
            backgroundColor: colors.primary,
            transform: [{ rotate: "-18deg" }]
          }}
        />
        <View
          style={{
            position: "absolute",
            left: 84,
            right: 92,
            top: 134,
            height: 4,
            borderRadius: 99,
            backgroundColor: colors.secondary,
            transform: [{ rotate: "16deg" }]
          }}
        />
      </View>

      <View style={{ position: "absolute", left: 42, top: 76, alignItems: "center" }}>
        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "#FFFFFF" }}>
          <Ionicons name="bicycle" size={22} color="#FFFFFF" />
        </View>
        <AppText weight="bold" style={{ fontSize: 12, marginTop: 6 }}>Driver</AppText>
      </View>

      <View style={{ position: "absolute", right: 42, bottom: 62, alignItems: "center" }}>
        <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: "#FFFFFF" }}>
          <Ionicons name="home" size={21} color="#FFFFFF" />
        </View>
        <AppText weight="bold" style={{ fontSize: 12, marginTop: 6 }}>Drop-off</AppText>
      </View>

      <View
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 14,
          borderRadius: 18,
          padding: 12,
          backgroundColor: "rgba(255,255,255,0.88)",
          borderWidth: 1,
          borderColor: colors.border
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
          <View style={{ flex: 1 }}>
            <AppText weight="bold">Live route preview</AppText>
            <AppText tone="muted" style={{ fontSize: 12 }}>Driver: {formatPoint(driverLocation)}</AppText>
          </View>
          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <AppText tone="muted" style={{ fontSize: 12 }}>Delivery point</AppText>
            <AppText weight="bold" style={{ fontSize: 12 }}>{formatPoint(destination)}</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};
