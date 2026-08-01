import { apiClient } from "./apiClient";

export const organizationService = {
  // Obtener todas las organizaciones (solo ADMIN)
  getAll: () => apiClient("/organizations"),

  // Obtener una organización por ID
  getById: (id) => apiClient(`/organizations/${id}`),

  getMyOrganizationProjects: () => apiClient("/projects/my-organization"),
  // Crear una organización
  create: (data) =>
    apiClient("/organizations", {
      method: "POST",
      body: data,
    }),

  // Actualizar una organización
  update: (id, data) =>
    apiClient(`/organizations/${id}`, {
      method: "PUT",
      body: data,
    }),

  // Eliminar una organización
  remove: (id) =>
    apiClient(`/organizations/${id}`, {
      method: "DELETE",
    }),

    verifyOrganization: (organizationId) =>
    apiClient(`/organizations/${organizationId}/verify`, {
      method: "PATCH",
      body: { verified: true },
    }),
};
