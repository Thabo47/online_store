import { useMutation } from "@tanstack/react-query";
import { loginWithFirebase, registerWithFirebase } from "@/backend/auth/authService";

export const useDemoAuth = () =>
  useMutation({
    mutationFn: ({ email, password, role, name }) => loginWithFirebase({ email, password, role, name })
  });

export const useRegisterAuth = () =>
  useMutation({
    mutationFn: ({ email, password, role, name }) => registerWithFirebase({ email, password, role, name })
  });
