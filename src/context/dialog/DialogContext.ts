import { createContext, Dispatch } from "react";

export type OpenFor = "ACCOUNT" | "ADD" | "REMOVE" | "EDIT" | null;

export type InitialState = {
  type: OpenFor;
};

export const initialState: InitialState = {
  type: null,
};

type DialogContextType = {
  state: InitialState;
  dispatch: Dispatch<{ type: "OPEN" | "CLOSE"; payload: OpenFor }>;
};

export const DialogContext = createContext<DialogContextType>({
  state: initialState,
  dispatch: () => null,
});
