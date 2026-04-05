import { configureStore } from '@reduxjs/toolkit';
import roleReducer from './slices/roleSlice';
import dialogReducer from './slices/dialogSlice';
import themeReducer from './slices/themeSlice';
import transactionReducer from './slices/transactionSlice'
import { transaction } from '@/lib/data/userData';

const isBrowser = typeof window !== "undefined";

export const store = configureStore({
  reducer: {
    role: roleReducer,
    dialog: dialogReducer,
    theme: themeReducer,
    transaction: transactionReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.subscribe(() => {
  if (!isBrowser) return;

  const state = store.getState();
  localStorage.setItem("theme", state.theme.isDark.toString());
  localStorage.setItem("role", state.role.role);
  localStorage.setItem("currency", state.role.currency);
  localStorage.setItem(
    "transaction",
    JSON.stringify(state.transaction.transactions)
  );
});
