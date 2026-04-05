import SummaryCard from "@/components/SummaryCard";
import { convertCurrency } from "@/lib/convertCurrency";
import { TotalExpenses, TotalIncome, RemainingBalance } from "@/lib/data/userData";


export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 grid-flow-row auto-rows-max lg:grid-cols-3 md:gap-4 gap-2">
        <SummaryCard
          title="Expenses"
          value={convertCurrency(TotalExpenses)}
          description="Total expenses for the month"
        />
        <SummaryCard
          title="Income"
          value={convertCurrency(TotalIncome)}
          description="Total income for the month"
        />
        <SummaryCard
          title="Balance"
          value={convertCurrency(RemainingBalance)}
          description="Remaining balance for the month"
        />
      </div>
    </div>
  );
}
