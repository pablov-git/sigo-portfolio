import { create } from '../lib/zustand';
import projectService from '../services/projectService';
import useAuthStore from './authStore';

export const useProjectStore = create((set, get) => ({
  // Estado inicial
  projects: [],
  currentProject: null,
  loading: false,
  error: null,

  // Obtener proyectos según el rol del usuario
 fetchProjects: async () => {
  set({ loading: true, error: null });
  try {
    const { currentUser } = useAuthStore.getState();
    
    let data;
    if (currentUser?.role === "PLATFORM_ADMIN") {
      // PLATFORM_ADMIN ve TODOS los proyectos (activos, inactivos, verificados, no verificados)
      data = await projectService.getAllAdmin();
    } else if (currentUser?.role === "ONG_ADMIN") {
      // ONG_ADMIN solo ve proyectos de su organización
      data = await projectService.getMyOrganizationProjects();
    } else {
      // Usuarios normales (donantes, etc.) solo ven proyectos activos y verificados
      data = await projectService.getAll();
    }
    
    set({ projects: data, loading: false });
  } catch (err) {
    console.error("Error cargando proyectos:", err);
    set({ error: err.message, loading: false });
  }
},

  // Crear nuevo proyecto
  addProject: async (projectData) => {
    if (!projectData) {
      set({ error: "Datos del proyecto requeridos" });
      return { success: false, error: "Datos del proyecto requeridos" };
    }

    console.log("addProject llamado con:", projectData);
    set({ loading: true, error: null });
    try {
      const newProject = await projectService.create(projectData);
      set((state) => ({
        projects: [...state.projects, newProject],
        loading: false,
      }));
      return { success: true, data: newProject };
    } catch (err) {
      console.error("Error creando proyecto:", err);
      set({ error: err.message, loading: false });
      return { success: false, error: err.message };
    }
  },

  // Actualizar proyecto
  updateProject: async (id, projectData) => {
    if (!id || !projectData) {
      set({ error: "ID y datos del proyecto requeridos" });
      return { success: false, error: "ID y datos requeridos" };
    }

    set({ loading: true, error: null });
    try {
      const updatedProject = await projectService.update(id, projectData);
      set((state) => ({
        projects: state.projects.map((p) =>
          p.id === id ? updatedProject : p
        ),
        currentProject:
          state.currentProject?.id === id ? updatedProject : state.currentProject,
        loading: false,
      }));
      return { success: true, data: updatedProject };
    } catch (err) {
      console.error(`Error actualizando proyecto ${id}:`, err);
      set({ error: err.message, loading: false });
      return { success: false, error: err.message };
    }
  },

  // Eliminar proyecto
  deleteProject: async (id) => {
    if (!id) {
      set({ error: "ID del proyecto requerido" });
      return { success: false, error: "ID del proyecto requerido" };
    }

    set({ loading: true, error: null });
    try {
      await projectService.delete(id);
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject:
          state.currentProject?.id === id ? null : state.currentProject,
        loading: false,
      }));
      return { success: true };
    } catch (err) {
      console.error(`Error eliminando proyecto ${id}:`, err);
      set({ error: err.message, loading: false });
      return { success: false, error: err.message };
    }
  },

  // Obtener proyecto por ID
  fetchProjectById: async (id) => {
    if (!id) {
      set({ error: "ID del proyecto requerido" });
      return { success: false, error: "ID del proyecto requerido" };
    }

    set({ loading: true, error: null });
    try {
      const data = await projectService.getById(id);
      set({ currentProject: data, loading: false });
      return { success: true, data };
    } catch (error) {
      console.error(`Error obteniendo proyecto ${id}:`, error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  // Obtener proyectos de la organización del usuario
  getMyOrganizationProjects: async () => {
    set({ loading: true, error: null });
    try {
      const data = await projectService.getMyOrganizationProjects();
      set({ projects: data, loading: false });
      return { success: true, data };
    } catch (error) {
      console.error("Error cargando proyectos de la organización:", error);
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },
  verifyProject: async (id) => {
  if (!id) {
    set({ error: "ID del proyecto requerido" });
    return { success: false, error: "ID del proyecto requerido" };
  }

  set({ loading: true, error: null });

  try {
    const verifiedProject = await projectService.verify(id);

    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? verifiedProject : p
      ),
      currentProject:
        state.currentProject?.id === id ? verifiedProject : state.currentProject,
      loading: false,
    }));

    return { success: true, data: verifiedProject };
  } catch (err) {
    console.error(`Error verificando proyecto ${id}:`, err);
    set({ error: err.message, loading: false });
    return { success: false, error: err.message };
  }
},

  // Limpiar errores
  clearError: () => set({ error: null }),

  // Limpiar proyecto actual
  clearCurrentProject: () => set({ currentProject: null }),
}));