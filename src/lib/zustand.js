import { useSyncExternalStore } from "react";

export function create(initializer) {
  let state;
  const listeners = new Set();

  const setState = (partial, replace = false) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (Object.is(nextState, state)) return;
    state = replace ? nextState : { ...state, ...nextState };
    listeners.forEach((listener) => listener());
  };

  const getState = () => state;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const api = { setState, getState, subscribe };
  state = initializer(setState, getState, api);

  const useStore = (selector = (currentState) => currentState) =>
    useSyncExternalStore(
      subscribe,
      () => selector(state),
      () => selector(state),
    );

  Object.assign(useStore, api);
  return useStore;
}

export function persist(initializer, options) {
  return (set, get, api) => {
    const storageName = options?.name;

    const save = () => {
      if (!storageName || typeof localStorage === "undefined") return;
      const currentState = get();
      const persistedState = options?.partialize
        ? options.partialize(currentState)
        : currentState;
      localStorage.setItem(storageName, JSON.stringify({ state: persistedState }));
    };

    const persistentSet = (partial, replace) => {
      set(partial, replace);
      save();
    };

    const initialState = initializer(persistentSet, get, api);
    let rehydratedState = initialState;
    let rehydrationError = null;

    try {
      if (storageName && typeof localStorage !== "undefined") {
        const storedValue = localStorage.getItem(storageName);
        if (storedValue) {
          const parsed = JSON.parse(storedValue);
          rehydratedState = { ...initialState, ...(parsed.state || {}) };
        }
      }
    } catch (error) {
      rehydrationError = error;
    }

    queueMicrotask(() => {
      options?.onRehydrateStorage?.()(rehydratedState, rehydrationError);
    });

    return rehydratedState;
  };
}
