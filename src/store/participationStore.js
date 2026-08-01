import { create } from "../lib/zustand";
import participationService from "../services/participationService";

export const useParticipationStore = create((set, get) => ({
  participations: [],
  myParticipations: [],
  pendingOng: [],
  pendingAdmin: [],
  currentParticipation: null,
  loading: false,
  error: null,

  // Todas las participaciones
  fetchAll: async () => {
    set({ loading: true });
    try {
      const data = await participationService.getAll();
      set({ participations: data, loading: false });
    } catch (error) {
      set({ error, loading: false });
    }
  },

  // Mis participaciones
  fetchMine: async () => {
    set({ loading: true });
    try {
      const data = await participationService.getMine();
      set({ myParticipations: data, loading: false });
    } catch (error) {
      set({ error, loading: false });
    }
  },

  // PENDIENTES ONG
  fetchPendingOng: async () => {
    const data = await participationService.getPendingOng();
    set({ pendingOng: data });
  },

  // PENDIENTES ADMIN
  fetchPendingAdmin: async () => {
    const data = await participationService.getPendingAdmin();
    set({ pendingAdmin: data });
  },

  // Obtener una participación por ID
  fetchById: async (id) => {
    const data = await participationService.getById(id);
    set({ currentParticipation: data });
  },

  // Iniciar participación
  start: async (challengeId) => {
    const data = await participationService.startParticipation(challengeId);
    get().fetchMine();
    return data;
  },

  // Completar participación
  complete: async (id, payload) => {
    const data = await participationService.completeParticipation(id, payload);
    get().fetchMine();
    return data;
  },

  // Validar ONG
  validateAsOng: async (id) => {
    await participationService.validateByOng(id);
    get().fetchPendingOng();
  },

  // Validar Admin
  validateAsAdmin: async (id) => {
    await participationService.validateByAdmin(id);
    get().fetchPendingAdmin();
  },

  // Rechazar ONG
  rejectAsOng: async (id, reason) => {
    await participationService.rejectByOng(id, reason);
    get().fetchPendingOng();
  },

  // Rechazar Admin
  rejectAsAdmin: async (id, reason) => {
    await participationService.rejectByAdmin(id, reason);
    get().fetchPendingAdmin();
  },

  // Eliminar participación
  delete: async (id) => {
    await participationService.delete(id);
    get().fetchMine();
  },

  // Reset del store
  reset: () =>
    set({
      participations: [],
      myParticipations: [],
      pendingOng: [],
      pendingAdmin: [],
      currentParticipation: null,
      loading: false,
      error: null,
    }),
}));
