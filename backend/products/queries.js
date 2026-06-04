import { getFirebaseProduct, getFirebaseProducts } from "@/backend/firebase/firestore";

export const fetchProducts = (storeId) => getFirebaseProducts(storeId);
export const fetchProduct = (productId) => getFirebaseProduct(productId);
