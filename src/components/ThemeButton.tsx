"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "./ui/button";
import { Moon02FreeIcons, Sun01FreeIcons } from "@hugeicons/core-free-icons";
import { useContext } from "react";
import { ThemeContext } from "@/context/theme/ThemeContext";

function ThemeButton() {
  const { state, dispatch } = useContext(ThemeContext);
  const alterTheme = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };
  return (
    <Button variant="outline" className="cursor-pointer" onClick={alterTheme}>
      <HugeiconsIcon icon={state.isDark ? Sun01FreeIcons : Moon02FreeIcons} />
    </Button>
  );
}

export default ThemeButton;
