import { ThemeState } from "@/shared/store/theme/type";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light-theme",
      drawerSide: "right",
      drawerPosition: "bottom",


      setTheme: (theme) => set({ theme }),

      toggleTheme: () =>
        set({
          theme: get().theme === "light-theme" ? "dark-theme" : "light-theme",
        }),

      setDrawerSide: (drawerSide) => set({ drawerSide }),

      setDrawerPosition: (drawerPosition) => set({ drawerPosition }),
    }),
    {
      name: "ui-store", 
      storage: createJSONStorage(() => localStorage),
    }
  )
);