"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { toggleTheme } from "@/store/slices/themeSlice";

export function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;


    if (savedTheme === "true" || (!savedTheme && systemDark)) {
      if (!isDark) {
        dispatch(toggleTheme());
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", String(isDark));
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return <>{children}</>;
}
