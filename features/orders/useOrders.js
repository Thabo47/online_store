import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  confirmPayment,
  createOrder,
  getFirebaseCustomerOrders,
  getFirebaseDeliveryOrders,
  getFirebaseOrder,
  updateDeliveryOrder
} from "@/backend/firebase/firestore";

export const useOrder = (orderId) =>
  useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getFirebaseOrder(orderId),
    enabled: Boolean(orderId),
    refetchInterval: 10000
  });

export const useCustomerOrders = (userId) =>
  useQuery({
    queryKey: ["customer-orders", userId],
    queryFn: () => getFirebaseCustomerOrders(userId),
    enabled: Boolean(userId),
    refetchInterval: 10000
  });

export const useDeliveryOrders = () =>
  useQuery({
    queryKey: ["delivery-orders"],
    queryFn: getFirebaseDeliveryOrders,
    refetchInterval: 10000
  });

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["active-order"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["delivery-orders"] });
      queryClient.setQueryData(["order", order.id], order);
    }
  });
};

export const useConfirmPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmPayment,
    onSuccess: ({ orderId }) => {
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["delivery-orders"] });
    }
  });
};

export const useUpdateDeliveryOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDeliveryOrder,
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["delivery-orders"] });
      queryClient.invalidateQueries({ queryKey: ["customer-orders"] });
      queryClient.invalidateQueries({ queryKey: ["active-order"] });
      queryClient.setQueryData(["order", order.id], order);
    }
  });
};
