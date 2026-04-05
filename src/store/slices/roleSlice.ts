import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RoleState {
  role: string;
}

const initialState: RoleState = {
  role: 'viewer'
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<{ role: string }>) => {
      state.role = action.payload.role || 'viewer';
    }
  }
});

export const { setRole } = roleSlice.actions;
export default roleSlice.reducer;
