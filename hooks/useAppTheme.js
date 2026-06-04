import { palette } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

export const useAppTheme = () => {
  const themeMode = useAppStore((state) => state.themeMode);
  const scheme = themeMode === "dark" ? "dark" : "light";

  return {
    scheme,
    colors: palette[scheme]
  };
};
