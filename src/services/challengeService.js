import { apiClient } from "./apiClient";

const challengeService = {
  // Desafíos activos (público / app)
  getAll: async () => apiClient("/challenges"),
  getAllAdmin: async () => apiClient("/challenges/admin/all"),

  // Un desafío por ID
  getById: async (id) => apiClient(`/challenges/${id}`),

  // Desafíos de un proyecto
  getByProject: async (projectId) =>
    apiClient(`/challenges/project/${projectId}`),

  // Desafíos de mi organización (ONG_ADMIN)
  getMyOrganization: async () =>
    apiClient("/challenges/my-organization"),

  // Crear desafío
create: async (requestPayload, imageFile) => {
  console.log("📤 Creando challenge con campos separados");

  const formData = new FormData();

  formData.append("uniqueId", requestPayload.uniqueId);
  formData.append("name", requestPayload.name);
  formData.append("description", requestPayload.description);
  formData.append("pointsReward", requestPayload.pointsReward);
  formData.append("isGeolocationRequired", requestPayload.isGeolocationRequired);
  formData.append("startDate", requestPayload.startDate);
  formData.append("projectId", requestPayload.projectId);

  // NUEVOS CAMPOS
  formData.append("requiredPhotos", requestPayload.requiredPhotos);
  formData.append("requiresDescription", requestPayload.requiresDescription);

  if (requestPayload.participationRequirements)
    formData.append("participationRequirements", requestPayload.participationRequirements);

  if (requestPayload.instructions)
    formData.append("instructions", requestPayload.instructions);

  // LAT / LNG
  if (requestPayload.challengeLatitude !== null && requestPayload.challengeLatitude !== undefined) {
    formData.append("challengeLatitude", requestPayload.challengeLatitude);
  }
  if (requestPayload.challengeLongitude !== null && requestPayload.challengeLongitude !== undefined) {
    formData.append("challengeLongitude", requestPayload.challengeLongitude);
  }

  if (requestPayload.validationRadiusMeters) {
    formData.append("validationRadiusMeters", requestPayload.validationRadiusMeters);
  }
  if (requestPayload.locationName) {
    formData.append("locationName", requestPayload.locationName);
  }
  if (requestPayload.validationCriteria) {
    formData.append("validationCriteria", requestPayload.validationCriteria);
  }
  if (requestPayload.endDate) {
    formData.append("endDate", requestPayload.endDate);
  }

  // 🔥 CATEGORÍAS (array)
  if (Array.isArray(requestPayload.categoryIds)) {
    requestPayload.categoryIds.forEach((id) =>
      formData.append("categoryIds", id)
    );
  }

  // Imagen
  if (imageFile) {
    formData.append("image", imageFile);
  }

  console.log("📤 FormData entries:");
  for (let [key, value] of formData.entries()) {
    console.log(`  ${key}: ${value}`);
  }

  return apiClient("/challenges", {
    method: "POST",
    body: formData,
  });
},

  // Actualizar sin imagen
  update: async (id, data) =>
    apiClient(`/challenges/${id}`, {
      method: "PUT",
      body: data,
    }),

  // Actualizar imagen
  updateImage: async (id, file) => {
    const formData = new FormData();
    formData.append("image", file);

    return apiClient(`/challenges/${id}/image`, {
      method: "PUT",
      body: formData,
    });
  },

  // Eliminar
  delete: async (id) =>
    apiClient(`/challenges/${id}`, {
      method: "DELETE",
    }),


  // CATEGORÍAS DINÁMICAS
  getCategories: async () => apiClient("/categories"),

  getCategoryById: async (id) => apiClient(`/categories/${id}`),
};

export default challengeService;
