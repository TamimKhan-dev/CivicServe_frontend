import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  getMe,
  logout,
  refreshToken,
  registerUser,
  updateUserProfile,
  userLogin,
  verifyOtp,
} from "@/api/auth";
import { getErrorMessage } from "@/lib/getErrorMessage";
import { useAuth } from "@/providers/auth.provider";

export function useLogin() {
  const { login } = useAuth();

  return useMutation({
    mutationFn: userLogin,
    onSuccess: () => {
      login();
      toast.success("Logged in successfully!");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useRegisterUser() {
  return useMutation({
    mutationFn: registerUser,
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useVerifyOtp() {
  return useMutation({
    mutationFn: verifyOtp,
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useGetMe(enabled: boolean) {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: (query) => query.state.data !== undefined,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      toast.success("Logout was Successful!");
      router.replace("/login");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Profile updated");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: refreshToken,
  });
}
