import { Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AppText } from "@/components/ui/AppText";
import { gradients } from "@/constants/theme";

export const PrimaryButton = ({ label, style, ...props }) => (
  <Pressable style={style} {...props}>
    <LinearGradient
      colors={gradients.hero}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ borderRadius: 18, paddingVertical: 16, alignItems: "center" }}
    >
      <AppText weight="bold" style={{ color: "#FFFFFF", fontSize: 16 }}>
        {label}
      </AppText>
    </LinearGradient>
  </Pressable>
);
