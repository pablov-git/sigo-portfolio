import { create } from "../lib/zustand";
import { persist } from "../lib/zustand";
import { authService } from "../services/authService";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      currentUser: null,
      token: null,
      refreshToken: null, // ✅ AGREGAR
      isLoading: false,
      error: null,

      setUser: (user, token = null, refreshToken = null) => {
        if (!user) {
          set({ error: "Usuario requerido" });
          return;
        }
        
        const updates = { 
          currentUser: user, 
          error: null 
        };
        
        if (token) updates.token = token;
        if (refreshToken) updates.refreshToken = refreshToken;
        
        set(updates);
      },

      login: async (email, password) => {
        if (!email || !password) {
          set({ error: "Email y contraseña requeridos" });
          return { success: false, error: "Email y contraseña requeridos" };
        }

        set({ isLoading: true, error: null });
        try {
          const data = await authService.login({ email, password });

          const user = {
            ...data.user,
            name: `${data.user.firstName} ${data.user.lastName}`,
          };

          console.log("✅ Login successful:", {
            user: user.email,
            hasAccessToken: !!data.accessToken,
            hasRefreshToken: !!data.refreshToken,
          });

          set({
            currentUser: user,
            token: data.accessToken,
            refreshToken: data.refreshToken, // ✅ GUARDAR refresh token
            isLoading: false,
          });

          return { success: true, user };
        } catch (error) {
          console.error("❌ Login error:", error);
          set({ error: error.message, isLoading: false });
          return { success: false, error: error.message };
        }
      },

      register: async () => {
        const error = "El registro está desactivado en la versión de demostración";
        set({ error, isLoading: false });
        return { success: false, error };
      },

      logout: () => {
        set({ 
          currentUser: null, 
          token: null, 
          refreshToken: null, // ✅ LIMPIAR
          error: null 
        });
        console.log("✅ User logged out");
      },

      hasPermission: (requiredRole) => {
        const state = get();
        if (!state.currentUser) return false;

        const hierarchy = {
          PLATFORM_ADMIN: 3,
          ONG_ADMIN: 2,
          SPONSOR: 2,
          USER: 1,
        };

        return (
          (hierarchy[state.currentUser.role] || 0) >=
          (hierarchy[requiredRole] || 0)
        );
      },

      isAuthenticated: () => {
        const state = get();
        return !!state.currentUser && !!state.token;
      },

      clearError: () => set({ error: null }),

      reset: () =>
        set({
          currentUser: null,
          token: null,
          refreshToken: null,
          isLoading: false,
          error: null,
        }),
    }),
    {
      name: "auth-store",
      partialize: (state) => ({
        currentUser: state.currentUser,
        token: state.token,
        refreshToken: state.refreshToken, // ✅ PERSISTIR
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("❌ Error rehydrating auth store:", error);
        } else {
          console.log("✅ Auth store rehydrated successfully");
        }
      },
    }
  )
);

export default useAuthStore;