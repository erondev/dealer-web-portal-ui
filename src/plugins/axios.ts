import axios from "axios";
import type { AxiosInstance } from "axios";
import { useAuthStore } from "@/stores/auth";
import router from "@/router";
import tokenService from "@/services/tokenService";

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  withCredentials: true, // Enable sending cookies with requests
  headers: {
    "Content-Type": "application/json",
  },
});
let isRefreshing = false;
let failedQueue: any = [];

const processQueue = (error: any, token = null) => {
  failedQueue.forEach((prom: any) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

apiClient.interceptors.request.use(
  (config) => {
    const token = tokenService.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
// ==================== RESPONSE INTERCEPTOR ====================
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If it's not a 401, reject it immediately.
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // If the refresh request failed, or if this is a request that has already been retried
    // and failed again, it means the refresh or the new token is invalid.
    // We log out the user.
    if (
      originalRequest.url?.includes("/auth/refresh-token") ||
      originalRequest._retry
    ) {
      const authStore = useAuthStore();
      authStore.removeSession();
      tokenService.removeAccessToken();
      sessionStorage.removeItem("__osen_auth_session__");
      router.push("/auth/login");
      return Promise.reject(error);
    }

    // Mark this request for retry BEFORE putting it in the queue or
    // becoming the "refresher".
    originalRequest._retry = true;

    // If we are already refreshing the token, add to the queue
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
    }

    // This is the first 401 request, it becomes the "refresher"
    isRefreshing = true;

    const authStore = useAuthStore();

    // Try refreshing the token using httpOnly cookie
    // Note: RefreshToken is now in httpOnly cookie, sent automatically by browser
    try {
      const { data } = await apiClient.post(
        "/auth/refresh-token",
        {},
        {
          withCredentials: true, // Important: Send cookies with request
        }
      );

      const { accessToken } = data;
      const user = JSON.parse(authStore.user ?? "{}");

      // Save new session (without refreshToken, it's in httpOnly cookie)
      authStore.saveSession({
        userID: user.userID,
        fullName: user.fullName,
        expiration: data.accessTokenExpiration,
      });

      // Update token in memory
      tokenService.setAccessToken(accessToken);

      //update permissions in memory
      tokenService.setPermissions(data.permissions);

      apiClient.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      // Process pending requests queue
      processQueue(null, accessToken);

      // Retry original request
      return apiClient(originalRequest);
    } catch (err) {
      // Error refreshing token
      processQueue(err, null);
      authStore.removeSession();
      tokenService.removeAccessToken();
      sessionStorage.removeItem("__osen_auth_session__");
      router.push("/auth/login");
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  }
);

export default apiClient;
