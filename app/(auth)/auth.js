import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { GlassCard } from "@/components/ui/GlassCard";
import { AppText } from "@/components/ui/AppText";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { useDemoAuth } from "@/features/auth/useDemoAuth";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

export const roleOptions = [
  {
    role: "customer",
    label: "Customer",
    email: "customer@mabenkeleng.co.ls",
    icon: "basket",
    copy: "Order groceries, track deliveries, reorder staples."
  },
  {
    role: "driver",
    label: "Driver",
    email: "driver@mabenkeleng.co.ls",
    icon: "bicycle",
    copy: "Accept trips, view earnings, manage delivery runs."
  }
];

export default function AuthScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState("customer");
  const [email, setEmail] = useState("customer@mabenkeleng.co.ls");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { colors } = useAppTheme();
  const mutation = useDemoAuth();
  const signIn = useAppStore((state) => state.signIn);
  const isDemoAccount = roleOptions.some((option) => option.email === email.trim().toLowerCase());

  const chooseRole = (option) => {
    setSelectedRole(option.role);
    setEmail(option.email);
  };

  return (
    <Screen contentContainerStyle={{ flexGrow: 1, justifyContent: "center", gap: 12 }}>
      <View style={{ gap: 8 }}>
        <AppText weight="bold" style={{ fontSize: 32 }}>
          Login
        </AppText>
        <AppText tone="muted">Choose customer or driver to open the right workspace.</AppText>
      </View>

      {roleOptions.map((option) => {
        const active = selectedRole === option.role;

        return (
          <Pressable key={option.role} onPress={() => chooseRole(option)}>
            <GlassCard style={{ borderColor: active ? colors.primary : colors.border }}>
              <View style={{ flexDirection: "row", gap: 14, alignItems: "center" }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: active ? colors.primary : "rgba(148,163,184,0.16)"
                  }}
                >
                  <Ionicons name={option.icon} size={22} color={active ? "#FFFFFF" : colors.text} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <AppText weight="bold">{option.label}</AppText>
                  <AppText tone="muted">{option.copy}</AppText>
                </View>
                <Ionicons name={active ? "checkmark-circle" : "ellipse-outline"} size={22} color={active ? colors.secondary : colors.textMuted} />
              </View>
            </GlassCard>
          </Pressable>
        );
      })}

      <GlassCard style={{ marginTop: 2 }}>
        <View style={{ gap: 14 }}>
          <AppText weight="bold">Email</AppText>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={{
              backgroundColor: colors.cardStrong,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 14,
              color: colors.text
            }}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={isDemoAccount ? "Password optional for demo" : "Password"}
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            style={{
              backgroundColor: colors.cardStrong,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 14,
              color: colors.text
            }}
          />
          {formError || mutation.isError ? (
            <AppText tone="accent">{formError || mutation.error?.message}</AppText>
          ) : null}
          <PrimaryButton
            label={mutation.isPending ? "Signing in..." : "Continue"}
            onPress={async () => {
              setFormError("");

              if (!email.trim()) {
                setFormError("Email is required.");
                return;
              }

              if (!isDemoAccount && !password) {
                setFormError("Password is required for non-demo accounts.");
                return;
              }

              try {
                const user = await mutation.mutateAsync({ email, password, role: selectedRole });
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

      <GlassCard style={{ marginTop: 2 }}>
        <View style={{ gap: 10 }}>
          <AppText weight="bold">Demo accounts</AppText>
          {roleOptions.map((option) => (
            <Pressable key={option.email} onPress={() => chooseRole(option)}>
              <AppText tone={selectedRole === option.role ? "accent" : "muted"}>
                {option.label}: {option.email}
              </AppText>
            </Pressable>
          ))}
        </View>
      </GlassCard>

      <Pressable onPress={() => router.push("/register")}>
        <AppText tone="accent" style={{ textAlign: "center" }}>
          Create a new account
        </AppText>
      </Pressable>
    </Screen>
  );
}
