import { payloadAction } from "../types/actionType";

type State = {
  isDark: boolean;
};


export const ThemeReducer = (
  state: State,
  action: payloadAction
): State => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { isDark: !state.isDark };

    default:
      return state;
  }
};