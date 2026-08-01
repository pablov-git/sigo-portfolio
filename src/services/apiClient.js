import { useAuthStore } from "../store/authStore";
import { mockApi } from "../mocks/mockApi";

const BASE_URL = import.meta.env.VITE_API_URL;
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== "false";

// Flag para evitar múltiples refresh simultáneos
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export async function apiClient(endpoint, options = {}) {
  const authStore = useAuthStore.getState();

  if (USE_MOCK_API) {
    return mockApi(endpoint, options, authStore.currentUser);
  }
  let token = authStore.token;
  const isFormData = options.body instanceof FormData;

  const config = {
    method: options.method || "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(!isFormData && options.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...(options.headers || {}),
    },
    body: isFormData
      ? options.body
      : options.body
      ? JSON.stringify(options.body)
      : undefined,
  };

  console.log("📤 REQUEST:", {
    url: `${BASE_URL}${endpoint}`,
    method: config.method,
    hasToken: !!token,
    user: authStore.currentUser?.email,
    role: authStore.currentUser?.role,
    verified: authStore.currentUser?.verified
  });

  try {
    let response = await fetch(`${BASE_URL}${endpoint}`, config);

    // Si el token expiró (401) y no estamos en el endpoint de refresh
    if (response.status === 401 && token && !endpoint.includes('/auth/refresh')) {
      console.log("🔄 Token expired, attempting refresh...");

      // Si ya estamos refrescando, esperar en la cola
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            config.headers.Authorization = `Bearer ${newToken}`;
            return fetch(`${BASE_URL}${endpoint}`, config);
          })
          .then(async (res) => {
            if (!res.ok) {
              const errorBody = await res.json().catch(() => null);
              throw new Error(errorBody?.message || `Error ${res.status}`);
            }
            const contentType = res.headers.get("content-type");
            if (contentType?.includes("application/json")) {
              return res.json();
            }
            return null;
          });
      }

      isRefreshing = true;

      try {
        const currentRefreshToken = authStore.refreshToken;

        if (!currentRefreshToken) {
          console.error("❌ No refresh token available");
          useAuthStore.getState().logout();
          processQueue(new Error("No refresh token available"), null);
          throw new Error("No refresh token available");
        }

        // ✅ CORRECCIÓN: Enviar refresh token en el BODY
        const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            refreshToken: currentRefreshToken
          })
        });

        if (!refreshResponse.ok) {
          console.error("❌ Token refresh failed:", refreshResponse.status);
          const errorBody = await refreshResponse.json().catch(() => null);
          console.error("Error details:", errorBody);
          useAuthStore.getState().logout();
          processQueue(new Error("Token refresh failed"), null);
          throw new Error("Token refresh failed");
        }

        const refreshData = await refreshResponse.json();
        console.log("✅ Token refreshed successfully");

        // ✅ Actualizar tokens
        useAuthStore.getState().setUser(
          authStore.currentUser,
          refreshData.accessToken,
          refreshData.refreshToken || currentRefreshToken
        );

        // Procesar la cola de requests pendientes
        processQueue(null, refreshData.accessToken);

        // Reintentar la request original con el nuevo token
        config.headers.Authorization = `Bearer ${refreshData.accessToken}`;
        response = await fetch(`${BASE_URL}${endpoint}`, config);
        
      } catch (error) {
        console.error("❌ Refresh token error:", error);
        processQueue(error, null);
        useAuthStore.getState().logout();
        throw error;
      } finally {
        isRefreshing = false;
      }
    }

    if (!response.ok) {
      let errorBody = null;
      try {
        errorBody = await response.json();
      } catch {}

      console.error("❌ ERROR RESPONSE:", {
        status: response.status,
        statusText: response.statusText,
        body: errorBody,
        endpoint: endpoint
      });

      throw new Error(
        errorBody?.message || `Error ${response.status}: ${response.statusText}`
      );
    }

    const contentType = response.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      return await response.json();
    }

    return null;
  } catch (error) {
    console.error("❌ API Client Error:", error);
    throw error;
  }
}
