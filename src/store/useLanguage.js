import { create } from "zustand";
import { persist } from "zustand/middleware";
import translations from "../i18n/translations";

const useLanguage = create(
    persist(
        (set) => ({
            lang: "en", // "en" | "tl"
            setLang: (lang) => set({ lang }),
        }),
        { name: "igpit-lang" }
    )
);

// Use in components: const t = useT();
export const useT = () => translations[useLanguage((s) => s.lang)];

export default useLanguage;
