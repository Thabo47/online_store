import { create } from "zustand";

export const useAppStore = create((set) => ({
  role: "customer",
  user: null,
  themeMode: "light",
  language: "en",
  lowDataMode: false,
  winterMode: true,
  userLocation: null,
  locationStatus: "idle",
  cart: [],
  favorites: [],
  appliedCoupon: null,
  notifications: [
    "Clicks pharmacy deals expire this weekend.",
    "New grocery catalogues are live near Maseru.",
    "Compare soap deals before your next shop."
  ],
  setRole: (role) => set({ role: role === "driver" ? "driver" : "customer" }),
  signIn: (user) => {
    const role = user?.role === "driver" ? "driver" : "customer";
    return set({ user: { ...user, role }, role });
  },
  updateUser: (profile) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...profile } : profile
    })),
  signOut: () => set({ user: null, role: "customer", cart: [] }),
  clearCart: () => set({ cart: [], appliedCoupon: null }),
  toggleLanguage: () =>
    set((state) => ({
      language: state.language === "en" ? "st" : "en"
    })),
  toggleLowDataMode: () => set((state) => ({ lowDataMode: !state.lowDataMode })),
  toggleWinterMode: () => set((state) => ({ winterMode: !state.winterMode })),
  toggleThemeMode: () => set((state) => ({ themeMode: state.themeMode === "dark" ? "light" : "dark" })),
  setThemeMode: (themeMode) => set({ themeMode: themeMode === "dark" ? "dark" : "light" }),
  setUserLocation: (location) => set({ userLocation: location, locationStatus: location ? "ready" : "idle" }),
  setLocationStatus: (locationStatus) => set({ locationStatus }),
  toggleFavorite: (productId) =>
    set((state) => ({
      favorites: state.favorites.includes(productId)
        ? state.favorites.filter((id) => id !== productId)
        : [...state.favorites, productId]
    })),
  addToCart: (productId) =>
    set((state) => {
      const item = state.cart.find((entry) => entry.productId === productId);
      if (item) {
        return {
          cart: state.cart.map((entry) =>
            entry.productId === productId ? { ...entry, quantity: entry.quantity + 1 } : entry
          )
        };
      }

      return { cart: [...state.cart, { productId, quantity: 1 }] };
    }),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: quantity <= 0
        ? state.cart.filter((item) => item.productId !== productId)
        : state.cart.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    })),
  applyCoupon: (coupon) => set({ appliedCoupon: coupon })
}));
