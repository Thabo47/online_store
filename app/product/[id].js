import { Image, Linking, Pressable, View } from "react-native";
import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { GlassCard } from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useProduct } from "@/features/products/useProducts";
import { useAppStore } from "@/store/appStore";

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);

export default function ProductScreen() {
  const { id } = useLocalSearchParams();
  const { data: product, isLoading } = useProduct(id);
  const addToCart = useAppStore((state) => state.addToCart);
  const [imageFailed, setImageFailed] = useState(false);

  if (isLoading) {
    return (
      <Screen>
        <AppText>Loading product...</AppText>
      </Screen>
    );
  }

  if (!product) {
    return (
      <Screen>
        <AppText>Product not found.</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{ marginVertical: 18, gap: 18 }}>
        <Image
          source={imageSource(imageFailed ? product.fallbackImage : product.image)}
          onError={() => setImageFailed(true)}
          style={{ width: "100%", height: 280, borderRadius: 28, backgroundColor: "#F3F4F6" }}
          resizeMode="contain"
        />
        <GlassCard>
          <View style={{ gap: 12 }}>
            <AppText weight="bold" style={{ fontSize: 28 }}>
              {product.name}
            </AppText>
            <AppText tone="muted">{product.unit}</AppText>
            <AppText weight="bold" style={{ fontSize: 24 }}>
              LSL {product.price.toFixed(2)}
            </AppText>
            <AppText>{product.description}</AppText>
            {product.sourceUrl ? (
              <Pressable onPress={() => Linking.openURL(product.sourceUrl)}>
                <AppText tone="muted">Source: {product.sourceName}</AppText>
              </Pressable>
            ) : null}
            <AppText tone="muted">Nutrition: {product.nutrition}</AppText>
            <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              {(product.tags ?? []).map((tag) => (
                <View key={tag} style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "rgba(11,79,179,0.12)" }}>
                  <AppText>{tag}</AppText>
                </View>
              ))}
            </View>
          </View>
        </GlassCard>
        <PrimaryButton label="Add to cart" onPress={() => addToCart(product.id)} />
      </View>
    </Screen>
  );
}
