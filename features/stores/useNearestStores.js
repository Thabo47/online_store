import { useMemo } from "react";
import { storesWithNearest } from "@/constants/mockData";
import { useAppStore } from "@/store/appStore";
import { useStores } from "./useStores";

export const useNearestStores = () => {
  const userLocation = useAppStore((state) => state.userLocation);
  const { data: firebaseStores = [] } = useStores();

  return useMemo(() => {
    const stores = firebaseStores.length ? firebaseStores : storesWithNearest(userLocation ?? undefined);

    return [...stores].sort((a, b) => {
      return (a.nearestBranch?.distanceKm ?? 0) - (b.nearestBranch?.distanceKm ?? 0);
    });
  }, [firebaseStores, userLocation]);
};
