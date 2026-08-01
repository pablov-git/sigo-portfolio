import { create } from "../lib/zustand";
import { userService } from "../services/userService";
import { organizationService } from "../services/organizationService";

export const useUserStore = create((set, get) => ({
  // Estado inicial
  user: null,
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,

  // Obtener datos del usuario actual
  fetchUserData: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await userService.getMe();
      set({ user: data, isLoading: false });
    } catch (error) {
      console.error("Error cargando usuario:", error);
      set({ error: error.message, isLoading: false });
    }
  },

  // Obtener todos los usuarios
  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await userService.getAllUsers();
      set({ users: data, isLoading: false });
    } catch (error) {
      console.error("Error cargando usuarios:", error);
      set({ error: error.message, isLoading: false });
    }
  },

  // Obtener usuario por ID
  getUser: async (id) => {
    if (!id) {
      set({ error: "ID de usuario requerido" });
      return { success: false, error: "ID de usuario requerido" };
    }

    set({ isLoading: true, error: null });
    try {
      const data = await userService.getUserById(id);
      set({ selectedUser: data, isLoading: false });
      return { success: true, data };
    } catch (error) {
      console.error(`Error cargando usuario ${id}:`, error);
      set({ error: error.message, isLoading: false });
      return { success: false, error: error.message };
    }
  },

  // La demo no permite crear cuentas ni usuarios.
  createUser: async () => {
    const error = "La creación de usuarios está desactivada en esta demo.";
    set({ error, isLoading: false });
    return { success: false, error };
  },

  // Actualizar usuario
  updateUser: async (id, data) => {
    if (!id || !data) {
      set({ error: "ID y datos de usuario requeridos" });
      return { success: false, error: "ID y datos requeridos" };
    }

    set({ isLoading: true, error: null });
    try {
      const updated = await userService.updateUser(id, data);
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? updated : u)),
        selectedUser: state.selectedUser?.id === id ? updated : state.selectedUser,
        isLoading: false,
      }));
      return { success: true, data: updated };
    } catch (error) {
      console.error(`Error actualizando usuario ${id}:`, error);
      set({ error: error.message, isLoading: false });
      return { success: false, error: error.message };
    }
  },

  // Eliminar usuario
  deleteUser: async (id) => {
    if (!id) {
      set({ error: "ID de usuario requerido" });
      return { success: false, error: "ID de usuario requerido" };
    }

    set({ isLoading: true, error: null });
    try {
      await userService.deleteUser(id);
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
        selectedUser: state.selectedUser?.id === id ? null : state.selectedUser,
        isLoading: false,
      }));
      return { success: true };
    } catch (error) {
      console.error(`Error eliminando usuario ${id}:`, error);
      set({ error: error.message, isLoading: false });
      return { success: false, error: error.message };
    }
  },

  // Verificar usuario
  verify: async (userId) => {
    if (!userId) {
      set({ error: "ID de usuario requerido" });
      return { success: false, error: "ID de usuario requerido" };
    }

    set({ isLoading: true, error: null });

    try {
      const user = get().users.find((u) => u.id === userId);

      if (!user) {
        throw new Error("Usuario no encontrado");
      }

      let updatedData;

      if (user.role === "USER") {
        updatedData = await userService.verifyUser(user.id);
      } else if (user.role === "ONG_ADMIN" || user.role === "SPONSOR") {
        // Obtener datos completos del usuario
        const fullUser = await userService.getUserById(user.id);

        // Obtener ID de organización
        let organizationId = fullUser.organization?.id;

        if (!organizationId) {
          // Buscar la organización si no está en el usuario
          const organizations = await organizationService.getAll();
          const userOrg = organizations.find((org) =>
            org.members?.some((member) => member.id === user.id)
          );

          if (!userOrg) {
            throw new Error("Este usuario no tiene una organización asociada");
          }

          organizationId = userOrg.id;
        }

        // Verificar la organización
        await organizationService.verifyOrganization(organizationId);

        // Obtener usuario actualizado
        updatedData = await userService.getUserById(user.id);
      } else {
        throw new Error("No se puede verificar usuarios con rol PLATFORM_ADMIN");
      }

      // Actualizar el listado
      set((state) => ({
        users: state.users.map((u) =>
          u.id === userId ? { ...u, verified: true } : u
        ),
        selectedUser:
          state.selectedUser?.id === userId
            ? { ...state.selectedUser, verified: true }
            : state.selectedUser,
        isLoading: false,
      }));

      return { success: true };
    } catch (error) {
      console.error("Error al verificar usuario:", error);
      set({ error: error.message, isLoading: false });
      return { success: false, error: error.message };
    }
  },

  // Limpiar errores
  clearError: () => set({ error: null }),

  // Limpiar estado seleccionado
  clearSelectedUser: () => set({ selectedUser: null }),
}));