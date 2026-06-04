import { useQuery } from "@tanstack/react-query";
import { fetchProduct, fetchProducts } from "@/backend/products/queries";

export const useProducts = (storeId) =>
  useQuery({
    queryKey: ["products", storeId],
    queryFn: () => fetchProducts(storeId)
  });

export const useProduct = (productId) =>
  useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProduct(productId),
    enabled: Boolean(productId)
  });
