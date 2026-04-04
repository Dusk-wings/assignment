import { createContext } from "react";
import { payloadAction } from "../types/actionType";

export const initialState = {
    isDark: false
}

type ThemeContextType = {
    state: typeof initialState;
    dispatch: React.Dispatch<payloadAction>;
}

export const ThemeContext = createContext<ThemeContextType>({
    state: initialState,
    dispatch: () => null
});