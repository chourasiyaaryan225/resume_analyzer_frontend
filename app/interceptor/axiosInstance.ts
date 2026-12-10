
import axios from "axios";

const TOKEN_STORAGE_KEY = "token";

const PUBLIC_AUTH_ENDPOINTS = [
  "/api/v1/auth/login",
  "/api/v1/auth/register",
];

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const requestUrl = config.url ?? "";

    const isPublicAuthRequest = PUBLIC_AUTH_ENDPOINTS.some(
      (endpoint) => requestUrl.replace(/\/$/, "") === endpoint
    );

    if (!isPublicAuthRequest) {
      const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);

      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    }
  }

  return config;
});

type AuthResponse = {
  data?: {
    token?: unknown;
  };
};

export function storeAuthToken(responseData: unknown) {
  if (!responseData || typeof responseData !== "object") {
    throw new Error("The authentication response did not include a token.");
  }

  const token = (responseData as AuthResponse).data?.token;

  if (typeof token !== "string" || token.length === 0) {
    throw new Error("The authentication response did not include a token.");
  }

  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export default apiClient;
