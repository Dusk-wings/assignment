"use client";

import TransactionTable from "@/components/TransactionTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import OverviewSection from "@/components/OverviewSection";

export default function Home() {
  const transactions = useSelector((state: RootState) => state.transaction.transactions);

  return (
    <div className="flex justify-center flex-col gap-8 p-4">
      <OverviewSection />
      <Card >
        <CardHeader>
          <CardTitle>
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TransactionTable />
        </CardContent>
      </Card>
    </div>
  );
}
