import { apiClient } from "./apiClient";

const participationService = {
  // Iniciar participación
  startParticipation: async (challengeId) =>
    apiClient(`/participations/challenge/${challengeId}/start`, {
      method: "POST",
    }),

  // Completar participación con evidencias
  completeParticipation: async (id, data) =>
    apiClient(`/participations/${id}/complete`, {
      method: "POST",
      body: data,
    }),

  // Validaciones
  validateByOng: async (id) =>
    apiClient(`/participations/${id}/validate/ong`, {
      method: "PATCH",
    }),

  validateByAdmin: async (id) =>
    apiClient(`/participations/${id}/validate/admin`, {
      method: "PATCH",
    }),

  // Rechazos
  rejectByOng: async (id, reason) =>
    apiClient(`/participations/${id}/reject/ong`, {
      method: "PATCH",
      body: { reason },
    }),

  rejectByAdmin: async (id, reason) =>
    apiClient(`/participations/${id}/reject/admin`, {
      method: "PATCH",
      body: { reason },
    }),

  // Obtener participaciones
  getAll: async () => apiClient("/participations"),

  getById: async (id) => apiClient(`/participations/${id}`),

  delete: async (id) =>
    apiClient(`/participations/${id}`, {
      method: "DELETE",
    }),

  // Pendientes
  getPendingOng: async () => apiClient("/participations/pending/ong"),

  getPendingAdmin: async () => apiClient("/participations/pending/admin"),

  // Participaciones del usuario autenticado
  getMine: async () => apiClient("/participations/me"),

  // Participaciones por desafío
  getByChallenge: async (challengeId) =>
    apiClient(`/participations/challenge/${challengeId}`),
};

export default participationService;
