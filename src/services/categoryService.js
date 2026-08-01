import { apiClient } from "./apiClient";

export const categoryService = {
  getAll: () => apiClient("/categories"),
  getById: (id) => apiClient(`/categories/${id}`),
};