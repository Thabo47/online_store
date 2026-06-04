import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";
import { AppText } from "@/components/ui/AppText";

export const BannerCard = ({ banner }) => (
  <LinearGradient
    colors={banner.gradient}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={{ borderRadius: 28, padding: 22, width: 290, marginRight: 16 }}
  >
    <View style={{ gap: 8 }}>
      <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 22 }}>
        {banner.title}
      </AppText>
      <AppText style={{ color: "rgba(255,255,255,0.86)", lineHeight: 22 }}>{banner.subtitle}</AppText>
    </View>
  </LinearGradient>
);
