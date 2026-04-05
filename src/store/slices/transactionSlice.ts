import { transaction } from "@/lib/data/userData";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Transaction {
    id: number;
    title: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    date: string;
}

interface initialState {
    transactions: Transaction[];
}

const initialState: initialState = {
    transactions: transaction,
}

const transactionSlice = createSlice({
    name: 'transaction',
    initialState,
    reducers: {
        setTransactions: (state, action: PayloadAction<{ transactions: Transaction[] }>) => {
            state.transactions = action.payload.transactions || [];
        },
        addTransaction: (state, action: PayloadAction<{ transaction: Transaction }>) => {
            state.transactions.push(action.payload.transaction);
        },
        deleteTransaction: (state, action: PayloadAction<{ id: number }>) => {
            state.transactions = state.transactions.filter((transaction) => transaction.id !== action.payload.id);
        },
        updateTransaction: (state, action: PayloadAction<{ transaction: Transaction }>) => {
            state.transactions = state.transactions.map((transaction) => transaction.id === action.payload.transaction.id ? action.payload.transaction : transaction);
        },
    }
});

export const { setTransactions, addTransaction, deleteTransaction, updateTransaction } = transactionSlice.actions;
export default transactionSlice.reducer;