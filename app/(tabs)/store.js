import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StoreCard } from "@/components/cards/StoreCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { AppText } from "@/components/ui/AppText";
import { LocationPermissionCard } from "@/components/location/LocationPermissionCard";
import { categories } from "@/constants/mockData";
import { useProducts } from "@/features/products/useProducts";
import { useNearestStores } from "@/features/stores/useNearestStores";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function StoreScreen() {
  const router = useRouter();
  const stores = useNearestStores();
  const { data: products = [] } = useProducts();
  const [activeCategory, setActiveCategory] = useState("All");
  const { colors } = useAppTheme();

  const filteredStores = useMemo(() => {
    if (activeCategory === "All") {
      return stores;
    }

    const storeIds = new Set(products.filter((item) => item.category === activeCategory).map((item) => item.storeId));
    return stores.filter((store) => store.category === activeCategory || storeIds.has(store.id));
  }, [activeCategory, products, stores]);

  return (
    <Screen>
      <View style={{ marginVertical: 10, gap: 12 }}>
        <AppText weight="bold" style={{ fontSize: 28 }}>
          Stores
        </AppText>
        <SearchBar onPress={() => router.push("/search")} placeholder="Search supermarkets, pharmacies, produce..." />
        <Pressable onPress={() => router.push("/savings")}>
          <View
            style={{
              borderRadius: 22,
              padding: 16,
              backgroundColor: colors.primary,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12
            }}
          >
            <View style={{ flex: 1 }}>
              <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 17 }}>Open savings hub</AppText>
              <AppText style={{ color: "rgba(255,255,255,0.82)", marginTop: 4 }}>Catalogues, coupons, saved deals, alerts, shopping list.</AppText>
            </View>
            <AppText weight="bold" style={{ color: "#FFFFFF" }}>Go</AppText>
          </View>
        </Pressable>
        <LocationPermissionCard />
      </View>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {categories.map((category) => (
          <Pressable key={category.id} onPress={() => setActiveCategory(category.name)}>
            <View
              style={{
                borderRadius: 999,
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: activeCategory === category.name ? colors.primary : colors.cardStrong,
                borderWidth: 1,
                borderColor: activeCategory === category.name ? colors.primary : colors.border
              }}
            >
              <AppText style={{ color: activeCategory === category.name ? "#FFFFFF" : colors.text, fontSize: 13 }}>{category.name}</AppText>
            </View>
          </Pressable>
        ))}
      </View>

      <SectionHeader title={activeCategory === "All" ? "Nearest branches" : activeCategory} />
      {filteredStores.map((store) => (
        <StoreCard key={store.id} store={store} />
      ))}
    </Screen>
  );
}
