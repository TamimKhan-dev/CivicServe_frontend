import apiClient from "@/lib/apiClient";
import type { ApiResponse, RequestPayment } from "@/types";

export function allPayments() {
  return apiClient<ApiResponse<RequestPayment[]>>(
    `/api/v1/payments/get-all-payment`,
  );
}
