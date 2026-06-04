import { Redirect, Tabs } from "expo-router";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";

const icons = {
  home: "home",
  store: "storefront",
  cart: "basket",
  orders: "cube",
  profile: "person"
};

export default function TabLayout() {
  const { scheme, colors } = useAppTheme();
  const role = useAppStore((state) => state.role);
  const user = useAppStore((state) => state.user);
  const hidden = { href: null };

  if (!user) {
    return <Redirect href="/auth" />;
  }

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          position: "absolute",
          left: 18,
          right: 18,
          bottom: 18,
          borderTopWidth: 0,
          backgroundColor: "transparent",
          elevation: 0,
          height: 72
        },
        tabBarBackground: () => (
          <BlurView
            tint={scheme === "dark" ? "dark" : "light"}
            intensity={40}
            style={{ flex: 1, borderRadius: 26, overflow: "hidden", backgroundColor: colors.tab }}
          />
        ),
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={icons[route.name] || "ellipse"} size={size} color={color} />
        )
      })}
    >
      <Tabs.Screen name="home" options={{ title: role === "driver" ? "Drive" : "Home" }} />
      <Tabs.Screen name="store" options={role === "driver" ? hidden : { title: "Stores" }} />
      <Tabs.Screen name="cart" options={role === "customer" ? { title: "Cart" } : hidden} />
      <Tabs.Screen name="orders" options={{ title: role === "driver" ? "Trips" : "Orders" }} />
      <Tabs.Screen name="profile" options={{ title: "Account" }} />
    </Tabs>
  );
}
