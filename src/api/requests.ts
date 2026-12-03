import apiClient from "@/lib/apiClient";
import type {
  Category,
  CreateRequestPayload,
  CreateRequestResponse,
  Department,
  ProfileData,
  QueryParams,
  RequestDetails,
  RequestPayment,
  RequestsResponse,
  Service,
} from "@/types";
import type { ApiList, ApiResponse } from "@/types/shared/common.types";

export function myRecentRequests() {
  return apiClient<RequestsResponse>(
    `/api/v1/request/my-requests?sortOrder=desc&limit=4`,
  );
}

export function adminRecentRequests() {
  return apiClient<RequestsResponse>(
    `/api/v1/request/all-requests?sortOrder=desc&limit=4`,
  );
}

export function getRecentAssignedTasks() {
  return apiClient<RequestsResponse>(
    `/api/v1/request/all-requests?sortOrder=desc&limit=4`,
  );
}

export function allCategories() {
  return apiClient<ApiResponse<Category[]>>(`/api/v1/category/all-categories`);
}

export function myRequests(query: QueryParams) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  return apiClient<RequestsResponse>(
    `/api/v1/request/my-requests?${params.toString()}`,
  );
}

export function allDepartments() {
  return apiClient<ApiList<Department>>("/api/v1/department/all-departments");
}

export function allServices() {
  return apiClient<ApiList<Service>>("/api/v1/service/all-services");
}

export function createRequest(payload: CreateRequestPayload) {
  return apiClient<CreateRequestResponse>("/api/v1/request/create-request", {
    method: "POST",
    body: payload,
  });
}

export function uploadRequestImage(requestId: string, file: File) {
  const formData = new FormData();
  formData.append("imageUrl", file);

  return apiClient(`/api/v1/request/${requestId}/image`, {
    method: "POST",
    body: formData,
  });
}

export function createCheckoutSession(requestId: string) {
  return apiClient<ApiResponse<{ paymentUrl: string }>>(
    `/api/v1/payments/checkout/${requestId}`,
    {
      method: "POST",
    },
  );
}

export function getPaymentDetails(sessionId: string) {
  return apiClient<ApiResponse<RequestPayment>>(
    `/api/v1/payments/session/${sessionId}`,
  );
}

export function getSingleRequest(requestId: string) {
  return apiClient<ApiResponse<RequestDetails>>(`/api/v1/request/${requestId}`);
}

export function allRequests(query: QueryParams) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.append(key, String(value));
    }
  });

  return apiClient<RequestsResponse>(
    `/api/v1/request/all-requests?${params.toString()}`,
  );
}

export function updateRequestStatus({
  requestId,
  status,
}: {
  requestId: string;
  status: string;
}) {
  return apiClient(`/api/v1/request/${requestId}/status`, {
    method: "PATCH",
    body: { status },
  });
}

export function fetchAllStaffs() {
  return apiClient<ApiResponse<ProfileData[]>>("/api/v1/user/staffs");
}

export function assignStaff(payload: { requestId: string; staffId: string }) {
  return apiClient(`/api/v1/request/${payload.requestId}/assign`, {
    method: "PATCH",
    body: { staffId: payload.staffId },
  });
}
