import { useEffect } from "react";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAppStore } from "@/store/appStore";
import { getSavedSession, subscribeAuthSession } from "@/backend/auth/authService";

const queryClient = new QueryClient();

function RootNavigator() {
  const { scheme } = useAppTheme();
  const signIn = useAppStore((state) => state.signIn);

  useEffect(() => {
    getSavedSession().then((session) => {
      if (session) {
        signIn(session);
      }
    });

    return subscribeAuthSession((session) => {
      if (session) {
        signIn(session);
      }
    });
  }, [signIn]);

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)/auth" />
        <Stack.Screen name="(auth)/register" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="search" />
        <Stack.Screen name="savings" />
        <Stack.Screen name="tracking/[id]" />
        <Stack.Screen name="product/[id]" />
        <Stack.Screen name="store/[id]" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <RootNavigator />
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
