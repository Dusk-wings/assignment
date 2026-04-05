import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type OpenFor = "ACCOUNT" | "ADD" | "REMOVE" | "EDIT" | null;

export interface DialogState {
  type: OpenFor;
  title: string;
  description: string;
  isOperatable: boolean;
  OperatableText?: string;
  isOpen: boolean;
}

const initialState: DialogState = {
  type: null,
  title: "",
  description: "",
  isOperatable: false,
  isOpen: false,
};

const dialogSlice = createSlice({
  name: 'dialog',
  initialState,
  reducers: {
    openDialog: (state, action: PayloadAction<Omit<DialogState, 'isOpen'>>) => {
      state.type = action.payload.type;
      state.title = action.payload.title;
      state.description = action.payload.description;
      state.isOperatable = action.payload.isOperatable;
      state.OperatableText = action.payload.OperatableText;
      state.isOpen = true;
    },
    closeDialog: (state) => {
      state.type = null;
      state.title = "";
      state.description = "";
      state.isOperatable = false;
      state.OperatableText = undefined;
      state.isOpen = false;
    }
  }
});

export const { openDialog, closeDialog } = dialogSlice.actions;
export default dialogSlice.reducer;
