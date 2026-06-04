import { Image, Linking, Modal, Platform, Pressable, ScrollView, View } from "react-native";
import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { useAppTheme } from "@/hooks/useAppTheme";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";

const imageSource = (image) => (typeof image === "string" ? { uri: image } : image);
const imageUri = (image) => (typeof image === "string" ? image : Image.resolveAssetSource(image)?.uri);

const downloadImage = (item) => {
  const uri = imageUri(item.image);

  if (!uri) {
    return;
  }

  if (Platform.OS === "web") {
    const link = document.createElement("a");
    link.href = uri;
    link.download = `${item.title || "catalogue"}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  Linking.openURL(uri);
};

export const CatalogPanel = ({ title = "Catalogues", items = [] }) => {
  const { colors } = useAppTheme();
  const [selectedItem, setSelectedItem] = useState(null);

  if (!items.length) {
    return null;
  }

  return (
    <GlassCard style={{ padding: 12, borderRadius: 26 }}>
      <View style={{ gap: 10 }}>
        <AppText weight="bold" style={{ fontSize: 18 }}>
          {title}
        </AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingRight: 6 }}>
          {items.map((item, index) => (
            <Pressable key={`${item.title}-${index}`} onPress={() => setSelectedItem(item)}>
              <Image
                source={imageSource(item.image)}
                style={{
                  width: 118,
                  height: 156,
                  borderRadius: 16,
                  backgroundColor: colors.cardStrong
                }}
                resizeMode="contain"
              />
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Modal visible={Boolean(selectedItem)} transparent animationType="fade" onRequestClose={() => setSelectedItem(null)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.72)", justifyContent: "center", padding: 18 }}>
          <GlassCard style={{ padding: 12, borderRadius: 28 }}>
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <AppText weight="bold" style={{ fontSize: 18, flex: 1 }}>
                  {selectedItem?.title ?? "Catalogue"}
                </AppText>
                <Pressable onPress={() => setSelectedItem(null)}>
                  <AppText weight="bold">Close</AppText>
                </Pressable>
              </View>
              {selectedItem ? (
                <Image source={imageSource(selectedItem.image)} style={{ width: "100%", height: 440, borderRadius: 22, backgroundColor: colors.cardStrong }} resizeMode="contain" />
              ) : null}
              {selectedItem ? <PrimaryButton label="Download catalogue" onPress={() => downloadImage(selectedItem)} /> : null}
            </View>
          </GlassCard>
        </View>
      </Modal>
    </GlassCard>
  );
};
