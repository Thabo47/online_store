import { View } from "react-native";
import { BlurView } from "expo-blur";
import { useAppTheme } from "@/hooks/useAppTheme";

export const GlassCard = ({ children, style, contentStyle, ...props }) => {
  const { scheme, colors } = useAppTheme();

  return (
    <View
      style={[
        {
          borderRadius: 24,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: colors.border
        },
        style
      ]}
      {...props}
    >
      <BlurView
        intensity={scheme === "dark" ? 28 : 50}
        tint={scheme === "dark" ? "dark" : "light"}
        style={[{ padding: 18, backgroundColor: colors.card }, contentStyle]}
      >
        {children}
      </BlurView>
    </View>
  );
};
