import { useMemo, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Linking, Pressable, Share, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/AppText";
import { ProductCard } from "@/components/cards/ProductCard";
import { CatalogPanel } from "@/components/cards/CatalogPanel";
import { SearchBar } from "@/components/ui/SearchBar";
import { GlassCard } from "@/components/ui/GlassCard";
import { useProducts } from "@/features/products/useProducts";
import { useNearestStores } from "@/features/stores/useNearestStores";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function StoreDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSection, setActiveSection] = useState("shop");
  const [sortMode, setSortMode] = useState("promo");
  const [promoOnly, setPromoOnly] = useState(false);
  const stores = useNearestStores();
  const store = stores.find((entry) => entry.id === id);
  const { data: items = [] } = useProducts(id);
  const { colors } = useAppTheme();
  const sections = store?.sections ?? [];
  const selectedSection = sections.find((section) => section.id === activeSection) ?? sections[0];
  const sectionItems = selectedSection?.productDepartment ? items.filter((item) => item.department === selectedSection.productDepartment) : items;

  const storeCategories = useMemo(() => {
    const values = sectionItems.map((item) => item.category).filter(Boolean);
    return ["All", ...new Set(values)];
  }, [sectionItems]);

  const filteredItems = useMemo(() => {
    const categoryItems = activeCategory === "All" ? sectionItems : sectionItems.filter((item) => item.category === activeCategory);
    const promotedItems = promoOnly ? categoryItems.filter((item) => item.tags?.length) : categoryItems;

    return [...promotedItems].sort((a, b) => {
      if (sortMode === "price") {
        return a.price - b.price;
      }

      if (sortMode === "store") {
        return a.name.localeCompare(b.name);
      }

      return (b.tags?.length ?? 0) - (a.tags?.length ?? 0);
    });
  }, [activeCategory, promoOnly, sectionItems, sortMode]);

  const openNearestBranch = () => {
    const branch = store?.nearestBranch;

    if (!branch) {
      return;
    }

    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${branch.latitude},${branch.longitude}`);
  };

  const shareStore = () => {
    Share.share({
      message: `Check ${store?.name ?? "this store"} deals on Mabenkeleng.`
    });
  };

  return (
    <Screen contentContainerStyle={{ paddingHorizontal: 14 }}>
      <View style={{ marginVertical: 10, gap: 16 }}>
        <View
          style={{
            borderRadius: 28,
            padding: 18,
            backgroundColor: store?.sections?.[0]?.accent ?? colors.primary,
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 22 }}>
            {selectedSection?.name ?? "Shop"}
          </AppText>
        </View>

        {store?.nearestBranch ? (
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Pressable onPress={openNearestBranch} style={{ flex: 1 }}>
              <GlassCard style={{ borderRadius: 20 }}>
                <View style={{ gap: 6 }}>
                  <AppText weight="bold">{store.nearestBranch.name}</AppText>
                  <AppText tone="muted" numberOfLines={2}>{store.nearestBranch.address}</AppText>
                  <AppText tone="accent">{store.distance} - Open hours</AppText>
                </View>
              </GlassCard>
            </Pressable>
            <Pressable onPress={shareStore}>
              <GlassCard style={{ borderRadius: 20 }}>
                <Ionicons name="share-social-outline" size={22} color={colors.text} />
              </GlassCard>
            </Pressable>
          </View>
        ) : null}
        <SearchBar placeholder="Search by brand, item, category..." onPress={() => router.push(`/search?storeId=${store?.id ?? ""}`)} />

        {sections.length ? (
          <View style={{ flexDirection: "row", gap: 8 }}>
            {sections.map((section) => (
              <Pressable
                key={section.id}
                onPress={() => {
                  setActiveSection(section.id);
                  setActiveCategory("All");
                }}
                style={{ flex: 1 }}
              >
                <View
                  style={{
                    borderRadius: 18,
                    paddingHorizontal: 12,
                    paddingVertical: 12,
                    backgroundColor: selectedSection?.id === section.id ? section.accent || colors.primary : colors.cardStrong,
                    borderWidth: 1,
                    borderColor: selectedSection?.id === section.id ? section.accent || colors.primary : colors.border
                  }}
                >
                  <AppText weight="bold" style={{ color: selectedSection?.id === section.id ? "#FFFFFF" : colors.text, textAlign: "center" }}>
                    {section.name}
                  </AppText>
                </View>
              </Pressable>
            ))}
          </View>
        ) : null}

        <CatalogPanel title={selectedSection?.catalogTitle ?? "Catalogues"} items={selectedSection?.catalogImages ?? []} />

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
          {storeCategories.map((category) => (
            <Pressable key={category} onPress={() => setActiveCategory(category)}>
              <View
                style={{
                  borderRadius: 999,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  backgroundColor: activeCategory === category ? colors.primary : colors.cardStrong,
                  borderWidth: 1,
                  borderColor: activeCategory === category ? colors.primary : colors.border
                }}
              >
                <AppText style={{ color: activeCategory === category ? "#FFFFFF" : colors.text, fontSize: 13 }}>{category}</AppText>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          {[
            ["promo", "Trending"],
            ["price", "Price"],
            ["store", "A-Z"]
          ].map(([value, label]) => (
            <Pressable key={value} onPress={() => setSortMode(value)}>
              <View
                style={{
                  borderRadius: 999,
                  paddingHorizontal: 13,
                  paddingVertical: 9,
                  backgroundColor: sortMode === value ? colors.primary : colors.cardStrong,
                  borderWidth: 1,
                  borderColor: sortMode === value ? colors.primary : colors.border
                }}
              >
                <AppText style={{ color: sortMode === value ? "#FFFFFF" : colors.text, fontSize: 13 }}>{label}</AppText>
              </View>
            </Pressable>
          ))}
          <Pressable onPress={() => setPromoOnly((value) => !value)}>
            <View
              style={{
                borderRadius: 999,
                paddingHorizontal: 13,
                paddingVertical: 9,
                backgroundColor: promoOnly ? "#C92A4B" : colors.cardStrong,
                borderWidth: 1,
                borderColor: promoOnly ? "#C92A4B" : colors.border
              }}
            >
              <AppText style={{ color: promoOnly ? "#FFFFFF" : colors.text, fontSize: 13 }}>Filters</AppText>
            </View>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
          {filteredItems.map((item) => (
            <ProductCard key={item.id} product={item} compact grid />
          ))}
        </View>
      </View>
    </Screen>
  );
}
