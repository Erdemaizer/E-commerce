import { type JSX, type FC, useState, useCallback } from "react";
import {
    THEME_KEY,
    ThemeContext,
    type ThemeType,
} from "../context/themeContext";

type ThemeProviderType = {
    readonly children: JSX.Element;
};

const getTheme = (): ThemeType => {
    const theme = localStorage.getItem(THEME_KEY) as ThemeType;
    return theme === "light" || theme === null ? "light" : "dark";
};

export const ThemeProvider: FC<ThemeProviderType> = ({ children }) => {
    const [theme, setTheme] = useState<ThemeType>(getTheme());

    const toggleTheme = useCallback(() => {
        if (getTheme() === "dark") {
            setTheme("light");
            localStorage.setItem(THEME_KEY, "light");
        } else {
            setTheme("dark");
            localStorage.setItem(THEME_KEY, "dark");
        }
    }, [setTheme]);

    return (
        <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
    );
};
