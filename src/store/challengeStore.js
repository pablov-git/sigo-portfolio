import { create } from "../lib/zustand";
import challengeService from "../services/challengeService";
import useAuthStore from "./authStore";

function generateUniqueId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2);
}

export const useChallengeStore = create((set, get) => ({
  challenges: [],
  currentChallenge: null,
  categories: [],
  loading: false,
  error: null,

  // FORM COMPLETO CON NUEVOS CAMPOS
  form: {
    name: "",
    description: "",
    locationName: "",
    challengeLatitude: null,
    challengeLongitude: null,
    validationRadiusMeters: 10,
    validationCriteria: "",
    startDate: "",
    endDate: "",
    pointsReward: 1,
    projectId: null,
    isGeolocationRequired: true,
    image: null,
    uniqueId: "",

    // 🔥 CAMPOS NUEVOS
    participationRequirements: "",
    instructions: "",
    requiredPhotos: 0,
    requiresDescription: false,
    categoryIds: [],
  },

  updateField: (key, value) =>
    set((state) => ({
      form: { ...state.form, [key]: value },
    })),

  reset: () =>
    set({
      form: {
        name: "",
        description: "",
        locationName: "",
        challengeLatitude: null,
        challengeLongitude: null,
        validationRadiusMeters: 10,
        validationCriteria: "",
        startDate: "",
        endDate: "",
        pointsReward: 1,
        projectId: null,
        isGeolocationRequired: true,
        image: null,
        uniqueId: "",

        participationRequirements: "",
        instructions: "",
        requiredPhotos: 0,
        requiresDescription: false,
        categoryIds: [],
      },
    }),

  // FETCH GENERAL
  fetchChallenges: async () => {
    const { currentUser } = useAuthStore.getState();
    set({ loading: true, error: null });

    try {
      let data = [];

      switch (currentUser?.role) {
        case "PLATFORM_ADMIN":
          data = await challengeService.getAllAdmin();
          break;
        case "ONG_ADMIN":
          data = await challengeService.getMyOrganization();
          break;
        default:
          data = await challengeService.getAll();
          break;
      }

      const challenges = Array.isArray(data) ? data : data?.content ?? [];

      set({ challenges, loading: false });
    } catch (err) {
      console.error("Error cargando desafíos:", err);
      set({ error: err.message, loading: false });
    }
  },

  // FETCH CATEGORÍAS
  fetchCategories: async () => {
    try {
      const res = await challengeService.getCategories();
      set({ categories: res || [] });
    } catch (err) {
      console.error("Error cargando categorías:", err);
    }
  },

  // Por proyecto
  fetchByProject: async (projectId) => {
    set({ loading: true, error: null });
    try {
      const data = await challengeService.getByProject(projectId);

      const challenges = Array.isArray(data) ? data : data?.content ?? [];

      set({ challenges, loading: false });
    } catch (err) {
      console.error("Error cargando desafíos por proyecto:", err);
      set({ error: err.message, loading: false });
    }
  },

  // Por ID
  fetchChallengeById: async (id) => {
    set({ loading: true, error: null });
    try {
      const data = await challengeService.getById(id);

      set({ currentChallenge: data, loading: false });
    } catch (err) {
      console.error("Error cargando desafío:", err);
      set({ error: err.message, loading: false });
    }
  },

  // Crear
  createChallenge: async () => {
    const { form } = get();
    set({ loading: true, error: null });

    try {
      const {
        image,
        uniqueId,
        challengeLatitude,
        challengeLongitude,
        validationRadiusMeters,
        pointsReward,
        categoryIds,
        ...rest
      } = form;

      const requestPayload = {
        ...rest,

        // defaults
        uniqueId: uniqueId || generateUniqueId(),
        challengeLatitude: challengeLatitude ?? 0,
        challengeLongitude: challengeLongitude ?? 0,
        validationRadiusMeters: validationRadiusMeters ?? 10,
        pointsReward: pointsReward ?? 1,
        categoryIds: categoryIds || [],
      };

      const newChallenge = await challengeService.create(
        requestPayload,
        image
      );

      set((state) => ({
        challenges: [...state.challenges, newChallenge],
        loading: false,
      }));

      return { success: true, data: newChallenge };
    } catch (err) {
      console.error("Error completo:", err);
      set({ error: err.message, loading: false });
      return { success: false, error: err.message };
    }
  },
}));

export default useChallengeStore;
