import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useRegisterAuth } from "@/features/auth/useDemoAuth";
import { useAppStore } from "@/store/appStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { roleOptions } from "./auth";

export default function RegisterScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [selectedRole, setSelectedRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("new.customer@mabenkeleng.co.ls");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const mutation = useRegisterAuth();
  const signIn = useAppStore((state) => state.signIn);

  const inputStyle = {
    backgroundColor: colors.cardStrong,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: colors.text
  };

  return (
    <Screen contentContainerStyle={{ flexGrow: 1, justifyContent: "center", gap: 16 }}>
      <View style={{ gap: 8 }}>
        <AppText weight="bold" style={{ fontSize: 32 }}>
          Register
        </AppText>
        <AppText tone="muted">Create a customer or driver account.</AppText>
      </View>

      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        {roleOptions.map((option) => {
          const active = selectedRole === option.role;
          return (
            <Pressable
              key={option.role}
              onPress={() => {
                setSelectedRole(option.role);
                setEmail(`new.${option.role}@mabenkeleng.co.ls`);
              }}
              style={{
                width: "48%",
                minHeight: 82,
                borderRadius: 14,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: active ? colors.primary : colors.cardStrong,
                borderWidth: 1,
                borderColor: active ? colors.primary : colors.border,
                padding: 10
              }}
            >
              <Ionicons name={option.icon} size={22} color={active ? "#FFFFFF" : colors.text} />
              <AppText style={{ color: active ? "#FFFFFF" : colors.text, textAlign: "center", marginTop: 6, fontSize: 12 }}>
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <GlassCard>
        <View style={{ gap: 12 }}>
          <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={colors.textMuted} style={inputStyle} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email address"
            placeholderTextColor={colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            style={inputStyle}
          />
          <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={colors.textMuted} secureTextEntry style={inputStyle} />
          {formError || mutation.isError ? <AppText tone="accent">{formError || mutation.error?.message}</AppText> : null}
          <PrimaryButton
            label={mutation.isPending ? "Creating account..." : "Create account"}
            onPress={async () => {
              setFormError("");

              if (!name.trim() || !email.trim() || !password) {
                setFormError("Name, email, and password are required.");
                return;
              }

              try {
                const user = await mutation.mutateAsync({ email, password, role: selectedRole, name });
                signIn(user);
                router.replace("/(tabs)/home");
              } catch {
                // Error is rendered from the mutation state.
              }
            }}
            disabled={mutation.isPending}
          />
        </View>
      </GlassCard>

      <Pressable onPress={() => router.replace("/auth")}>
        <AppText tone="accent" style={{ textAlign: "center" }}>
          Already have an account? Login
        </AppText>
      </Pressable>
    </Screen>
  );
}
