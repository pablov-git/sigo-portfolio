import { apiClient } from "./apiClient";

const ProjectService = {
  getAll: async () => apiClient("/projects"),
  getAllAdmin: async () => apiClient("/projects/admin/all"),
  getById: async (id) => apiClient(`/projects/${id}`),

  create: async (projectData) =>
    apiClient("/projects", {
      method: "POST",
      body: projectData
    }),

  update: async (id, projectData) =>
    apiClient(`/projects/${id}`, {
      method: "PUT",
      body: projectData
    }),

  delete: async (id) =>
    apiClient(`/projects/${id}`, {
      method: "DELETE"
    }),
    getMyOrganizationProjects: async () => {
    return apiClient("/projects/my-organization"); 
  },
  verify: async (id) =>
    apiClient(`/projects/${id}/verify`, {
      method: "PATCH",
      body: { verified: true },
    }),
};

export default ProjectService;


