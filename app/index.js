import { useEffect } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { AppText } from "@/components/ui/AppText";

export default function Index() {
  const router = useRouter();
  const cartX = useSharedValue(-80);
  const brandScale = useSharedValue(0.92);

  useEffect(() => {
    brandScale.value = withSequence(
      withTiming(1.05, { duration: 900, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) })
    );
    cartX.value = withTiming(260, { duration: 4200, easing: Easing.inOut(Easing.cubic) });

    const timer = setTimeout(() => router.replace("/auth"), 5000);
    return () => clearTimeout(timer);
  }, [brandScale, cartX, router]);

  const cartStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: cartX.value }]
  }));

  const brandStyle = useAnimatedStyle(() => ({
    transform: [{ scale: brandScale.value }]
  }));

  return (
    <LinearGradient
      colors={["#0B4FB3", "#0D8E6F"]}
      style={{ flex: 1, justifyContent: "center", paddingHorizontal: 28, overflow: "hidden" }}
    >
      <View style={{ gap: 26 }}>
        <Animated.View style={brandStyle}>
          <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 42, letterSpacing: 0 }}>
            MABENKELENG
          </AppText>
          <AppText style={{ color: "rgba(255,255,255,0.84)", marginTop: 8 }}>
            Groceries, essentials, and deliveries across Lesotho.
          </AppText>
        </Animated.View>

        <View style={{ height: 96, justifyContent: "center" }}>
          <View style={{ height: 3, backgroundColor: "rgba(255,255,255,0.28)", borderRadius: 999 }} />
          <Animated.View
            style={[
              {
                position: "absolute",
                width: 72,
                height: 72,
                borderRadius: 36,
                backgroundColor: "#FFFFFF",
                alignItems: "center",
                justifyContent: "center"
              },
              cartStyle
            ]}
          >
            <Ionicons name="cart" size={34} color="#0B4FB3" />
          </Animated.View>
        </View>
      </View>
    </LinearGradient>
  );
}
