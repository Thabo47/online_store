import { Text } from "react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

export const AppText = ({ tone = "default", weight = "regular", style, ...props }) => {
  const { colors } = useAppTheme();
  const color = tone === "muted" ? colors.textMuted : tone === "accent" ? colors.accent : colors.text;
  const fontWeight = weight === "bold" ? "700" : weight === "medium" ? "600" : "400";

  return <Text style={[{ color, fontSize: 15, fontWeight }, style]} {...props} />;
};
