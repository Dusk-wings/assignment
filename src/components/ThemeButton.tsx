"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "./ui/button";
import { Moon02FreeIcons, Sun01FreeIcons } from "@hugeicons/core-free-icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { toggleTheme } from "@/store/slices/themeSlice";

function ThemeButton() {
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const dispatch = useDispatch();
  const alterTheme = () => {
    dispatch(toggleTheme());
  };
  return (
    <Button variant="outline" className="cursor-pointer" onClick={alterTheme}>
      <HugeiconsIcon icon={isDark ? Sun01FreeIcons : Moon02FreeIcons} />
    </Button>
  );
}

export default ThemeButton;
