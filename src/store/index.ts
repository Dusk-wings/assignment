import { configureStore } from '@reduxjs/toolkit';
import roleReducer from './slices/roleSlice';
import dialogReducer from './slices/dialogSlice';
import themeReducer from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    role: roleReducer,
    dialog: dialogReducer,
    theme: themeReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
