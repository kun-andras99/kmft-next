"use client";

import { useThemeStore } from "@/shared/store/theme/store";
import { useEffect } from "react";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const theme = useThemeStore((s) => s.theme);
    const setTheme = useThemeStore((s) => s.setTheme);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") as
      | "light-theme"
      | "dark-theme"
      | null;

        if (savedTheme) {
        setTheme(savedTheme);
        }
    }, [setTheme]);

    useEffect(() => {
        const isDark = theme === "dark-theme";

        document.documentElement.classList.toggle("dark-theme", isDark);
        document.body.classList.toggle("dark-theme", isDark);

        document.documentElement.classList.toggle("light-theme", !isDark);
        document.body.classList.toggle("light-theme", !isDark);
    }, [theme]);

    return children;
}