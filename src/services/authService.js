import { apiClient } from "./apiClient";

const accountCreationDisabled = () => {
  throw new Error("La creación de cuentas está desactivada en esta demo.");
};

export const authService = {
  login: (credentials) =>
    apiClient("/auth/login", {
      method: "POST",
      body: credentials,
    }),

  register: accountCreationDisabled,

  logout: () =>
    apiClient("/auth/logout", {
      method: "POST",
    }),

  verifyToken: async (token) => {
    try {
      return await apiClient("/auth/verify", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      return null;
    }
  },
};
