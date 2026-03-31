import { create } from 'zustand';
import { LOCAL_STORAGE_KEYS } from '../constants/appConstants';

interface FavoritesState {
  favoriteIds: string[];
  toggle: (id: string) => void;
  isFavorite: (id: string) => boolean;
  loadFromStorage: () => void;
}

const saveToStorage = (ids: string[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEYS.FAVORITES, JSON.stringify(ids));
  } catch {}
};

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],

  toggle: (id) => {
    const current = get().favoriteIds;
    const updated = current.includes(id)
      ? current.filter((fid) => fid !== id)
      : [...current, id];
    set({ favoriteIds: updated });
    saveToStorage(updated);
  },

  isFavorite: (id) => get().favoriteIds.includes(id),

  loadFromStorage: () => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES);
      if (raw) {
        set({ favoriteIds: JSON.parse(raw) as string[] });
      }
    } catch {}
  },
}));
