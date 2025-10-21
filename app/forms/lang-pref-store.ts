import { create } from "zustand";
import { persist } from "zustand/middleware";

type LangState = {
  language: string;
};

type Actions = { setLanguage: (lang: string) => void };

export const useLanguagePrefStore = create<LangState & Actions>()(
  persist(
    (set) => ({
      language: "en",
      setLanguage: (lang: string) => set(() => ({ language: lang })),
    }),
    { name: "PREF_LANG" }
  )
);
