import { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/ui/Screen";
import { SearchBar } from "@/components/ui/SearchBar";
import { AppText } from "@/components/ui/AppText";
import { ProductCard } from "@/components/cards/ProductCard";
import { StoreCard } from "@/components/cards/StoreCard";
import { useProducts } from "@/features/products/useProducts";
import { useNearestStores } from "@/features/stores/useNearestStores";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function SearchScreen() {
  const router = useRouter();
  const { storeId = "" } = useLocalSearchParams();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState("relevance");
  const [promoOnly, setPromoOnly] = useState(false);
  const [gridView, setGridView] = useState(true);
  const { colors } = useAppTheme();
  const stores = useNearestStores();
  const { data: products = [] } = useProducts(storeId || undefined);
  const selectedStore = stores.find((store) => store.id === storeId);
  const matchingStores = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery || storeId) {
      return [];
    }

    return stores.filter((store) =>
      [store.name, store.category, store.nearestBranch?.name, store.nearestBranch?.address]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query, storeId, stores]);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const scopedProducts = storeId ? products.filter((product) => product.storeId === storeId) : products;
    const searchedProducts = normalizedQuery
      ? scopedProducts.filter((product) =>
          [product.name, product.category, product.unit, product.sourceName, ...(product.tags ?? [])]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        )
      : scopedProducts;
    const filteredProducts = promoOnly ? searchedProducts.filter((product) => product.tags?.length) : searchedProducts;

    return [...filteredProducts].sort((a, b) => {
      if (sortMode === "price") {
        return a.price - b.price;
      }

      if (sortMode === "name") {
        return a.name.localeCompare(b.name);
      }

      return (b.tags?.length ?? 0) - (a.tags?.length ?? 0);
    });
  }, [products, promoOnly, query, sortMode, storeId]);

  return (
    <Screen hideBackButton contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 18 }}>
      <View style={{ gap: 18 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ flex: 1 }}>
            <SearchBar
              autoFocus
              onChangeText={setQuery}
              placeholder={selectedStore ? `Search ${selectedStore.name}` : "Search deals, brands, stores..."}
              right={query ? (
                <Pressable onPress={() => setQuery("")}>
                  <Ionicons name="close-circle" size={22} color={colors.textMuted} />
                </Pressable>
              ) : null}
              value={query}
            />
          </View>
          <Pressable onPress={() => router.back()}>
            <AppText weight="bold" style={{ color: colors.primary }}>Cancel</AppText>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {[
            ["relevance", "Sort by"],
            ["price", "Price"],
            ["name", "A-Z"]
          ].map(([value, label]) => (
            <Pressable key={value} onPress={() => setSortMode(value)}>
              <View
                style={{
                  flexDirection: "row",
                  gap: 6,
                  alignItems: "center",
                  borderRadius: 999,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  backgroundColor: sortMode === value ? "rgba(11,79,179,0.12)" : colors.cardStrong
                }}
              >
                <AppText weight="medium" style={{ color: colors.primary }}>{label}</AppText>
                <Ionicons name="chevron-down" size={15} color={colors.primary} />
              </View>
            </Pressable>
          ))}
          <Pressable onPress={() => setPromoOnly((value) => !value)}>
            <View
              style={{
                borderRadius: 999,
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: promoOnly ? colors.primary : "rgba(11,79,179,0.12)"
              }}
            >
              <AppText weight="medium" style={{ color: promoOnly ? "#FFFFFF" : colors.primary }}>Filters</AppText>
            </View>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <AppText tone="muted">{results.length} offers found{matchingStores.length ? ` • ${matchingStores.length} stores` : ""}</AppText>
          <View style={{ flexDirection: "row", backgroundColor: colors.primary, borderRadius: 999, padding: 5 }}>
            <Pressable onPress={() => setGridView(true)}>
              <View style={{ borderRadius: 999, padding: 11, backgroundColor: gridView ? "#FFFFFF" : "transparent" }}>
                <Ionicons name="grid-outline" size={22} color={gridView ? colors.primary : "#FFFFFF"} />
              </View>
            </Pressable>
            <Pressable onPress={() => setGridView(false)}>
              <View style={{ borderRadius: 999, padding: 11, backgroundColor: !gridView ? "#FFFFFF" : "transparent" }}>
                <Ionicons name="list-outline" size={22} color={!gridView ? colors.primary : "#FFFFFF"} />
              </View>
            </Pressable>
          </View>
        </View>

        {matchingStores.length ? (
          <View style={{ gap: 12 }}>
            <AppText weight="bold" style={{ fontSize: 20 }}>Stores</AppText>
            {matchingStores.map((store) => <StoreCard key={store.id} store={store} />)}
          </View>
        ) : null}

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
          {results.map((product) => (
            <ProductCard key={product.id} product={product} compact fullWidth={!gridView} grid={gridView} />
          ))}
        </View>
      </View>
    </Screen>
  );
}
