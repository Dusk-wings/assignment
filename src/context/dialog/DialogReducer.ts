import { InitialState, OpenFor } from "./DialogContext";

export const DialogReducer = (
  state: InitialState,
  action: { type: "OPEN" | "CLOSE"; payload: OpenFor },
) => {
  switch (action.type) {
    case "OPEN":
      return { ...state, type: action.payload };
    case "CLOSE":
      return { ...state, type: null };
    default:
      return state;
  }
};
