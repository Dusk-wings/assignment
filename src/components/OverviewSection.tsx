"use client";

import SummaryCard from "./SummaryCard";
import { convertCurrency } from "@/lib/convertCurrency";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useMemo } from "react";

function OverviewSection() {
    const transactions = useSelector((state: RootState) => state.transaction.transactions);
    const currency = useSelector((state: RootState) => state.role.currency);

    const { expenses, income, balance } = useMemo(() => {
        let exp = 0;
        let inc = 0;

        transactions.forEach(t => {
            if (t.type === 'expense') {
                exp += t.amount;
            } else {
                inc += t.amount;
            }
        });

        return {
            expenses: exp,
            income: inc,
            balance: inc - exp
        };
    }, [transactions]);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-row auto-rows-max lg:grid-cols-3 md:gap-4 gap-2">
            <SummaryCard
                title="Expenses"
                value={convertCurrency(expenses, currency)}
                description="Total expenses for the month"
            />
            <SummaryCard
                title="Income"
                value={convertCurrency(income, currency)}
                description="Total income for the month"
            />
            <SummaryCard
                title="Balance"
                value={convertCurrency(balance, currency)}
                description="Remaining balance for the month"
            />
        </div>
    )
}

export default OverviewSection