import apiClient from "@/lib/apiClient";
import type {
  AdminStatsData,
  ApiResponse,
  CitizenStatsData,
  StaffStatsData,
} from "@/types";

export function citizenStats() {
  return apiClient<ApiResponse<CitizenStatsData>>(
    `/api/v1/stats/citizen-stats`,
  );
}

export function staffStats() {
  return apiClient<ApiResponse<StaffStatsData>>(`/api/v1/stats/staff-stats`);
}

export function adminStats() {
  return apiClient<ApiResponse<AdminStatsData>>(`/api/v1/stats/admin-stats`);
}
