import React from "react";
import { DialogReducer } from "./DialogReducer";
import { DialogContext, initialState } from "./DialogContext";

interface DialogProviderProps {
  children: React.ReactNode;
}

function DialogProvider({ children }: DialogProviderProps) {
  const [state, dispatch] = React.useReducer(DialogReducer, initialState);

  return (
    <DialogContext.Provider value={{ state, dispatch }}>{children}</DialogContext.Provider>
  );
}

export default DialogProvider;
