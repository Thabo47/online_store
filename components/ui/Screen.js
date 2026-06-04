import { Pressable, ScrollView, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppTheme } from "@/hooks/useAppTheme";

export const Screen = ({ children, contentContainerStyle, hideBackButton = false, ...props }) => {
  const { colors } = useAppTheme();
  const navigation = useNavigation();
  const canGoBack = !hideBackButton && navigation.canGoBack?.();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 96 }, contentContainerStyle]}
        {...props}
      >
        {canGoBack ? (
          <View style={{ marginBottom: 12 }}>
            <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: colors.cardStrong,
                  borderWidth: 1,
                  borderColor: colors.border,
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Ionicons name="chevron-back" size={24} color={colors.text} />
              </View>
            </Pressable>
          </View>
        ) : null}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
};
