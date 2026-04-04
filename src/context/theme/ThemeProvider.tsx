"use client";

import { ReactNode, useReducer, useEffect } from "react";
import { ThemeReducer } from "./ThemeReducer";
import { ThemeContext, initialState } from "./ThemeContext";

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [state, dispatch] = useReducer(ThemeReducer, initialState);

  useEffect(() => {
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      savedTheme = savedTheme == "true" ? "dark" : "light";
    }

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const theme = savedTheme || (systemDark ? "dark" : "light");

    if (theme == "dark") {
      dispatch({ type: "TOGGLE_THEME" });
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, []);

  useEffect(() => {
    if (!state.isDark) return;

    localStorage.setItem("theme", String(state.isDark));
    document.documentElement.classList.toggle("dark", state.isDark == true);
  }, [state.isDark]);

  useEffect(() => {
    if (state.isDark == true) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", String(state.isDark));
  }, [state.isDark]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
