import { View } from "react-native";
import { AppText } from "./AppText";

export const SectionHeader = ({ title, action }) => (
  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
    <AppText weight="bold" style={{ fontSize: 20 }}>
      {title}
    </AppText>
    {action ? <AppText tone="accent">{action}</AppText> : null}
  </View>
);
