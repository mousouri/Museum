import { create } from "zustand";

type MuseumState = {
  // Detail dialog
  detailId: string | null;
  openDetail: (id: string) => void;
  closeDetail: () => void;

  // Comparison tray
  compareIds: string[];
  toggleCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  compareOpen: boolean;
  openCompare: () => void;
  closeCompare: () => void;
};

export const useMuseum = create<MuseumState>((set, get) => ({
  detailId: null,
  openDetail: (id) => set({ detailId: id }),
  closeDetail: () => set({ detailId: null }),

  compareIds: [],
  toggleCompare: (id) => {
    const { compareIds } = get();
    if (compareIds.includes(id)) {
      set({ compareIds: compareIds.filter((c) => c !== id) });
    } else if (compareIds.length < 2) {
      set({ compareIds: [...compareIds, id] });
    } else {
      // replace the oldest
      set({ compareIds: [compareIds[1], id] });
    }
  },
  removeFromCompare: (id) =>
    set({ compareIds: get().compareIds.filter((c) => c !== id) }),
  clearCompare: () => set({ compareIds: [] }),
  compareOpen: false,
  openCompare: () => set({ compareOpen: true }),
  closeCompare: () => set({ compareOpen: false }),
}));
