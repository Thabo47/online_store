import { Image, Linking, Pressable, View } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useAppStore } from "@/store/appStore";
import { useAppTheme } from "@/hooks/useAppTheme";

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);

export const ProductCard = ({ product, compact = false, grid = false, fullWidth = false }) => {
  const router = useRouter();
  const addToCart = useAppStore((state) => state.addToCart);
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const { colors } = useAppTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const [added, setAdded] = useState(false);
  const isExternalProduct = product.id?.startsWith("live-");
  const isFavorite = favorites.includes(product.id);
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handleAdd = () => {
    if (isExternalProduct && product.sourceUrl) {
      Linking.openURL(product.sourceUrl);
      return;
    }

    scale.value = withSpring(1.08, {}, () => {
      scale.value = withSpring(1);
    });
    addToCart(product.id);
    setAdded(true);
  };

  const handleOpen = () => {
    if (isExternalProduct && product.sourceUrl) {
      Linking.openURL(product.sourceUrl);
      return;
    }

    router.push(`/product/${product.id}`);
  };

  return (
    <Animated.View style={[animatedStyle, fullWidth ? { width: "100%" } : grid ? { width: "48%" } : null]}>
      <Pressable onPress={handleOpen}>
        <GlassCard
          contentStyle={grid ? { padding: 12 } : null}
          style={grid ? { minHeight: 294, borderRadius: 22 } : compact ? { marginBottom: 0 } : { width: 230, marginRight: 16 }}
        >
          <View style={{ position: "relative" }}>
            <Image
              source={imageSource(imageFailed ? product.fallbackImage : product.image)}
              onError={() => setImageFailed(true)}
              style={{ width: "100%", height: grid ? 132 : compact ? 120 : 140, borderRadius: 16, marginBottom: grid ? 10 : 12, backgroundColor: "#E5E7EB" }}
              resizeMode="contain"
            />
            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                toggleFavorite(product.id);
              }}
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                width: 30,
                height: 30,
                borderRadius: 15,
                backgroundColor: "rgba(255,255,255,0.88)",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={18} color={isFavorite ? "#C92A4B" : colors.primary} />
            </Pressable>
          </View>
          <View style={{ gap: grid ? 6 : 8 }}>
            {product.tags?.[0] ? (
              <AppText style={{ color: "#C92A4B", fontSize: grid ? 12 : 13 }}>{product.tags[0] === "Wellness" ? "See Promotion" : product.tags[0]}</AppText>
            ) : null}
            <AppText weight="bold" style={{ fontSize: grid ? 18 : 18, color: grid ? colors.primary : colors.text }}>
              {product.price > 0 ? `LSL ${product.price.toFixed(2)}` : "See store"}
            </AppText>
            <AppText weight="bold" style={{ fontSize: grid ? 14 : 17 }} numberOfLines={2}>
              {product.name}
            </AppText>
            <AppText tone="muted" style={{ fontSize: grid ? 12 : 14 }} numberOfLines={2}>{product.category} - {product.unit}</AppText>
            <PrimaryButton label={isExternalProduct ? "View details" : added ? "Added" : "+ Add"} onPress={handleAdd} style={{ marginTop: 8 }} />
            {added && !isExternalProduct ? (
              <Pressable
                onPress={(event) => {
                  event.stopPropagation();
                  router.push("/(tabs)/cart");
                }}
              >
                <View
                  style={{
                    minHeight: 42,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: colors.border,
                    backgroundColor: colors.cardStrong,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8
                  }}
                >
                  <Ionicons name="cart-outline" size={18} color={colors.primary} />
                  <AppText weight="bold" style={{ color: colors.primary }}>Go to cart</AppText>
                </View>
              </Pressable>
            ) : null}
          </View>
        </GlassCard>
      </Pressable>
    </Animated.View>
  );
};
