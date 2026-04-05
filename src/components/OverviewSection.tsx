"use client";

import SummaryCard from "./SummaryCard";
import { convertCurrency } from "@/lib/convertCurrency";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useMemo } from "react";
import { format } from "date-fns";

function OverviewSection() {
    const transactions = useSelector((state: RootState) => state.transaction.transactions);
    const currency = useSelector((state: RootState) => state.role.currency);

    const { expenses, income, totalBalance, monthLabel } = useMemo(() => {
        const currentMonthKey = format(new Date(), "yyyy-MM"); 
        let exp = 0;
        let inc = 0;
        let totalInc = 0;
        let totalExp = 0;

        transactions.forEach(t => {
            if (t.type === 'income') {
                totalInc += t.amount;
                if (t.date.startsWith(currentMonthKey)) inc += t.amount;
            } else {
                totalExp += t.amount;
                if (t.date.startsWith(currentMonthKey)) exp += t.amount;
            }
        });

        return {
            expenses: exp,
            income: inc,
            totalBalance: totalInc - totalExp,
            monthLabel: format(new Date(), "MMMM yyyy"),
        };
    }, [transactions]);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-row auto-rows-max lg:grid-cols-3 md:gap-4 gap-2">
            <SummaryCard
                title="Expenses"
                value={convertCurrency(expenses, currency)}
                description={`Total expenses for ${monthLabel}`}
            />
            <SummaryCard
                title="Income"
                value={convertCurrency(income, currency)}
                description={`Total income for ${monthLabel}`}
            />
            <SummaryCard
                title="Balance"
                value={convertCurrency(totalBalance, currency)}
                description="Total all-time balance"
            />
        </div>
    )
}

export default OverviewSection