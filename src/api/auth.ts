import apiClient from "@/lib/apiClient";
import type {
  GetMeResponse,
  OtpVerificationPayload,
  UpdateProfilePayload,
  UserLoginPayload,
  UserRegisterPayload,
} from "@/types";

export function userLogin(payload: UserLoginPayload) {
  return apiClient(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/credential-login`,
    { method: "POST", body: payload },
  );
}

export function registerUser(payload: UserRegisterPayload) {
  return apiClient(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/register`,
    { method: "POST", body: payload },
  );
}

export function verifyOtp(payload: OtpVerificationPayload) {
  return apiClient(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/verify-email`,
    { method: "POST", body: payload },
  );
}

export async function getMe(): Promise<GetMeResponse> {
  return apiClient<GetMeResponse>("/api/v1/auth/get-me");
}

export function logout() {
  return apiClient(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/logout`,
    { method: "POST" },
  );
}

export function updateUserProfile({
  userId,
  name,
  phone,
  image,
}: UpdateProfilePayload) {
  const formData = new FormData();

  if (name) formData.append("name", name);
  if (phone !== undefined) formData.append("phone", phone);
  if (image) formData.append("image", image);

  return apiClient(`/api/v1/user/update-user/${userId}`, {
    method: "PATCH",
    body: formData,
  });
}

export function refreshToken() {
  return apiClient("/api/v1/auth/refresh-token", { method: "POST" });
}
