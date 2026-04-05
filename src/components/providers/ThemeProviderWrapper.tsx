"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store";
import { setTheme } from "@/store/slices/themeSlice";
import { setRole, setCurrency } from "@/store/slices/roleSlice";
import { setTransactions } from "@/store/slices/transactionSlice";
import { transaction as defaultTransactions } from "@/lib/data/userData";

// Bump this whenever you update userData.ts to invalidate the stale localStorage cache
const DATA_VERSION = "v2";

export function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedRole = localStorage.getItem('role');
    const savedCurrency = localStorage.getItem('currency');
    const savedTransactions = localStorage.getItem('transaction');

    if (savedTheme !== null) {
      dispatch(setTheme(savedTheme === "true"));
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      dispatch(setTheme(true));
    }

    if (savedRole) dispatch(setRole({ role: savedRole }));
    if (savedCurrency) dispatch(setCurrency({ currency: savedCurrency }));
    const storedVersion = localStorage.getItem('data_version');
    if (storedVersion !== DATA_VERSION) {
      // Data schema changed — reset to fresh default data and update version
      localStorage.removeItem('transaction');
      localStorage.setItem('data_version', DATA_VERSION);
      dispatch(setTransactions({ transactions: defaultTransactions }));
    } else if (savedTransactions) {
      try {
        dispatch(setTransactions({ transactions: JSON.parse(savedTransactions) }));
      } catch (err) {
        dispatch(setTransactions({ transactions: defaultTransactions }));
      }
    }
  }, [dispatch]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return <>{children}</>;
}
