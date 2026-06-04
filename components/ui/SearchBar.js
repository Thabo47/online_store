import { Ionicons } from "@expo/vector-icons";
import { Pressable, View, TextInput } from "react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

export const SearchBar = ({ placeholder, value, onChangeText, onSubmitEditing, onPress, autoFocus = false, right }) => {
  const { colors } = useAppTheme();

  const content = (
    <View
      style={{
        backgroundColor: colors.cardStrong,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 10
      }}
    >
      <Ionicons name="search" size={18} color={colors.textMuted} />
      <TextInput
        autoFocus={autoFocus}
        editable={!onPress}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={{ flex: 1, color: colors.text }}
        value={value}
      />
      {right}
    </View>
  );

  if (!onPress) {
    return content;
  }

  return <Pressable onPress={onPress}>{content}</Pressable>;
};
