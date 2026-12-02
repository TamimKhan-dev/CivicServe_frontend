import { type FetchOptions, ofetch } from "ofetch";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

let onSessionExpired: (() => void) | null = null;

export function setOnSessionExpired(callback: () => void) {
  onSessionExpired = callback;
}

export const baseApiClient = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",
}) as typeof ofetch;

const refreshClient = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",
});

let refreshPromise: Promise<void> | null = null;

function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = refreshClient("/api/v1/auth/refresh-token", {
      method: "POST",
    })
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

type ApiRequest = Parameters<typeof baseApiClient>[0];
type ApiOptions = FetchOptions<"json", any>;

async function apiClient<T>(
  request: ApiRequest,
  options?: ApiOptions,
): Promise<T> {
  try {
    return await baseApiClient<T>(request, options);
  } catch (error) {
    const status = (error as { response?: { status?: number } }).response
      ?.status;

    if (status !== 401) {
      throw error;
    }

    try {
      await refreshSession();

      return await baseApiClient<T>(request, options);
    } catch (refreshError) {
      onSessionExpired?.();
      throw refreshError;
    }
  }
}

export default apiClient;
