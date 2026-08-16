import { create } from "zustand";
import { cloneProfile, defaultProfile, type ProfileBundle } from "@/data/profile";

const STORAGE_KEY = "tamaki-profile-2026";

type Stored = {
  profile: ProfileBundle;
  source: "published" | "excel";
  fileName?: string;
};

type State = Stored & {
  hydrated: boolean;
  hydrate: () => void;
  applyExcel: (profile: ProfileBundle, fileName: string) => void;
  reset: () => void;
};

function persist(next: Stored) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota */
  }
}

export const useProfileStore = create<State>((set) => ({
  profile: cloneProfile(defaultProfile),
  source: "published",
  fileName: undefined,
  hydrated: false,
  hydrate: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        set({ hydrated: true });
        return;
      }
      const parsed = JSON.parse(raw) as Stored;
      if (parsed?.profile && parsed.source === "excel") {
        set({
          profile: parsed.profile,
          source: "excel",
          fileName: parsed.fileName,
          hydrated: true,
        });
        return;
      }
    } catch {
      /* keep published */
    }
    set({ hydrated: true });
  },
  applyExcel: (profile, fileName) => {
    const next: Stored = { profile, source: "excel", fileName };
    persist(next);
    set({ ...next, hydrated: true });
  },
  reset: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    set({
      profile: cloneProfile(defaultProfile),
      source: "published",
      fileName: undefined,
      hydrated: true,
    });
  },
}));
