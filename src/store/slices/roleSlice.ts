import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RoleState {
  role: string;
  currency: string;
}

const initialState: RoleState = {
  role: 'viewer',
  currency: 'INR',
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<{ role: string }>) => {
      state.role = action.payload.role || 'viewer';
    },
    setCurrency: (state, action: PayloadAction<{ currency: string }>) => {
      state.currency = action.payload.currency || 'INR';
    }
  }
});

export const { setRole, setCurrency } = roleSlice.actions;
export default roleSlice.reducer;
