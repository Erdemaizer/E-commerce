import { createContext } from "react";

export type ThemeType = 'light' | 'dark';

export type ThemeContextType = {
    theme?: ThemeType,
    toggleTheme?: () => void;
}

export const THEME_KEY = 'theme';

export const ThemeContext = createContext<ThemeContextType>({});

