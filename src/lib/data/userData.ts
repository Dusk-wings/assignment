import type { Transaction } from "@/store/slices/transactionSlice";

export const transaction: Transaction[] = [
    // --- JANUARY 2026 ---
    { id: 1, title: "Monthly Rent", amount: 25000, type: "expense", category: "Rent", date: "2026-01-01" },
    { id: 2, title: "New Year Party", amount: 4500, type: "expense", category: "Activity", date: "2026-01-02" },
    { id: 3, title: "Groceries", amount: 3200, type: "expense", category: "Groceries", date: "2026-01-05" },
    { id: 4, title: "Salary", amount: 120000, type: "income", category: "Salary", date: "2026-01-01" },
    { id: 5, title: "Internet Bill", amount: 1500, type: "expense", category: "Bill", date: "2026-01-10" },
    { id: 6, title: "Electricity Bill", amount: 3000, type: "expense", category: "Bill", date: "2026-01-15" },

    // --- FEBRUARY 2026 ---
    { id: 7, title: "Monthly Rent", amount: 25000, type: "expense", category: "Rent", date: "2026-02-01" },
    { id: 8, title: "Birthday Dinner", amount: 6000, type: "expense", category: "Activity", date: "2026-02-14" },
    { id: 9, title: "Groceries Weekly", amount: 2800, type: "expense", category: "Groceries", date: "2026-02-07" },
    { id: 10, title: "Groceries Weekly", amount: 3100, type: "expense", category: "Groceries", date: "2026-02-21" },
    { id: 11, title: "Salary", amount: 120000, type: "income", category: "Salary", date: "2026-02-01" },
    { id: 12, title: "Freelance Project", amount: 45000, type: "income", category: "Freelance", date: "2026-02-20" },

    // --- MARCH 2026 ---
    { id: 13, title: "Monthly Rent", amount: 25000, type: "expense", category: "Rent", date: "2026-03-01" },
    { id: 14, title: "Transport", amount: 5000, type: "expense", category: "Transport", date: "2026-03-05" },
    { id: 15, title: "Gas Bill", amount: 1200, type: "expense", category: "Bill", date: "2026-03-10" },
    { id: 16, title: "Water Bill", amount: 800, type: "expense", category: "Bill", date: "2026-03-15" },
    { id: 17, title: "Salary", amount: 125000, type: "income", category: "Salary", date: "2026-03-01" },
    { id: 18, title: "Shopping", amount: 7500, type: "expense", category: "Activity", date: "2026-03-25" },
    { id: 19, title: "Groceries", amount: 4200, type: "expense", category: "Groceries", date: "2026-03-12" },
    { id: 20, title: "Groceries", amount: 3800, type: "expense", category: "Groceries", date: "2026-03-28" },

    // --- APRIL 2026 (Till April 5th) ---
    { id: 21, title: "Monthly Rent", amount: 25000, type: "expense", category: "Rent", date: "2026-04-01" },
    { id: 22, title: "Salary", amount: 125000, type: "income", category: "Salary", date: "2026-04-01" },
    { id: 23, title: "Coffee & Snacks", amount: 450, type: "expense", category: "Groceries", date: "2026-04-02" },
    { id: 24, title: "Dinner Out", amount: 2500, type: "expense", category: "Activity", date: "2026-04-03" },
    { id: 25, title: "Gas Fill-up", amount: 4000, type: "expense", category: "Transport", date: "2026-04-04" },
    { id: 26, title: "Groceries", amount: 1500, type: "expense", category: "Groceries", date: "2026-04-05" },
];

export const categories = [
    "Groceries",
    "Salary",
    "Rent",
    "Transport",
    "Freelance",
    "Bill",
    "Activity",
]
