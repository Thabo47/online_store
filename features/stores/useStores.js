import { useQuery } from "@tanstack/react-query";
import { getFirebaseStores } from "@/backend/firebase/firestore";

export const useStores = () =>
  useQuery({
    queryKey: ["stores"],
    queryFn: getFirebaseStores
  });
