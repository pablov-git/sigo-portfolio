import { create } from "../lib/zustand";
import { categoryService } from "../services/categoryService";

export const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,
  error: null,

  fetchCategories: async () => {
    set({ loading: true, error: null });
    try {
      const data = await categoryService.getAll();
      set({ categories: data, loading: false });
    } catch (error) {
      console.error("Error cargando categorías:", error);
      set({ error: error.message, loading: false });
    }
  },
}));