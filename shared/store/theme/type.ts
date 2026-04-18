export type ThemeMode = "light-theme" | "dark-theme";
export type DrawerSide = "left" | "right";
export type DrawerPosition = "top" | "bottom";

export interface ThemeState {
  theme: ThemeMode;
  drawerSide: DrawerSide;
  drawerPosition: DrawerPosition;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;

  setDrawerSide: (side: DrawerSide) => void;
  setDrawerPosition: (position: DrawerPosition) => void;
}