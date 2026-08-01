import { create } from "../lib/zustand";
import { organizationService } from "../services/organizationService";
import { useAuthStore } from "./authStore";

export const useOrganizationStore = create((set, get) => ({
  // Estado inicial
  organizations: [],
  currentOrganization: null,
  loading: false,
  error: null,

  // Obtener todas las organizaciones (solo PLATFORM_ADMIN)
  fetchOrganizations: async () => {
    const { currentUser } = useAuthStore.getState();

    // Validar permisos
    if (currentUser?.role !== "PLATFORM_ADMIN") {
      const errorMsg = "No tienes permisos para acceder a las organizaciones";
      set({ error: errorMsg, organizations: [], loading: false });
      return { success: false, error: errorMsg };
    }

    set({ loading: true, error: null });
    try {
      const data = await organizationService.getAll();
      set({ organizations: data, loading: false });
      return { success: true, data };
    } catch (error) {
      console.error("Error cargando organizaciones:", error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Obtener organización por ID
  fetchOrganizationById: async (id) => {
    if (!id) {
      set({ error: "ID de organización requerido" });
      return { success: false, error: "ID de organización requerido" };
    }

    set({ loading: true, error: null });
    try {
      const data = await organizationService.getById(id);
      set({ currentOrganization: data, loading: false });
      return { success: true, data };
    } catch (error) {
      console.error(`Error cargando organización ${id}:`, error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Crear nueva organización
  createOrganization: async (data) => {
    if (!data) {
      set({ error: "Datos de organización requeridos" });
      return { success: false, error: "Datos de organización requeridos" };
    }

    set({ loading: true, error: null });
    try {
      const newOrg = await organizationService.create(data);
      set((state) => ({
        organizations: [...state.organizations, newOrg],
        loading: false,
      }));
      return { success: true, data: newOrg };
    } catch (error) {
      console.error("Error creando organización:", error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Actualizar organización
  updateOrganization: async (id, data) => {
    if (!id || !data) {
      set({ error: "ID y datos de organización requeridos" });
      return { success: false, error: "ID y datos requeridos" };
    }

    set({ loading: true, error: null });
    try {
      const updated = await organizationService.update(id, data);
      set((state) => ({
        organizations: state.organizations.map((org) =>
          org.id === id ? updated : org
        ),
        currentOrganization:
          state.currentOrganization?.id === id ? updated : state.currentOrganization,
        loading: false,
      }));
      return { success: true, data: updated };
    } catch (error) {
      console.error(`Error actualizando organización ${id}:`, error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Eliminar organización
  deleteOrganization: async (id) => {
    if (!id) {
      set({ error: "ID de organización requerido" });
      return { success: false, error: "ID de organización requerido" };
    }

    set({ loading: true, error: null });
    try {
      await organizationService.remove(id);
      set((state) => ({
        organizations: state.organizations.filter((o) => o.id !== id),
        currentOrganization:
          state.currentOrganization?.id === id ? null : state.currentOrganization,
        loading: false,
      }));
      return { success: true };
    } catch (error) {
      console.error(`Error eliminando organización ${id}:`, error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Limpiar errores
  clearError: () => set({ error: null }),

  // Limpiar organización actual
  clearCurrentOrganization: () => set({ currentOrganization: null }),

  // Limpiar todo el estado
  resetStore: () =>
    set({
      organizations: [],
      currentOrganization: null,
      loading: false,
      error: null,
    }),
}));