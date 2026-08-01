import { apiClient } from "./apiClient";

export const userService = {
  getAllUsers: () => apiClient("/users"),
  getUserById: (id) => apiClient(`/users/${id}`),
  createUser: () => {
    throw new Error("La creación de usuarios está desactivada en esta demo.");
  },
  updateUser: (id, data) =>
    apiClient(`/users/${id}`, { method: "PUT", body: data }),
  deleteUser: (id) => apiClient(`/users/${id}`, { method: "DELETE" }),
  verifyUser: (id) =>
    apiClient(`/users/${id}/verify`, {
      method: "PATCH",
      body: { verified: true },
    }),
  getMe: () => apiClient("/users/me"),
};
