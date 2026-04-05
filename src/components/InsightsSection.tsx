"use client";

import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  Analytics01FreeIcons, 
  ArrowUp01FreeIcons, 
  RankingFreeIcons,
  Wallet01FreeIcons
} from "@hugeicons/core-free-icons";

// Using colors from the theme/globals for consistency
const chartConfig = {
  count: {
    label: "Frequency",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

function InsightsSection() {
  const transactions = useSelector((state: RootState) => state.transaction.transactions);

  const stats = useMemo(() => {
    const categoryCounts: Record<string, number> = {};
    const categorySpending: Record<string, number> = {};
    let totalSpending = 0;
    const expenses = transactions.filter(t => t.type === 'expense');

    expenses.forEach(t => {
      categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
      totalSpending += t.amount;
    });

    const categoryData = Object.entries(categoryCounts).map(([name, count]) => ({
      name,
      count,
      fill: "var(--primary)",
    })).sort((a, b) => b.count - a.count);

    const topCategory = categoryData[0]?.name || "N/A";
    const highestSpendingCategory = Object.entries(categorySpending).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
    
    // Average monthly spending (assuming your data covers roughly 4 months)
    const avgMonthly = totalSpending / 4;

    return {
      categoryData,
      topCategory,
      highestSpendingCategory,
      avgMonthly,
      totalCount: expenses.length
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center gap-2">
            <HugeiconsIcon icon={Analytics01FreeIcons} className="text-primary" />
            <CardTitle>Spending Frequency</CardTitle>
          </div>
          <CardDescription>Number of transactions per category</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="aspect-auto h-[300px] w-full">
            <BarChart data={stats.categoryData} margin={{ top: 20 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="name" 
                tickLine={false} 
                axisLine={false} 
                tickMargin={10} 
                className="text-xs font-medium"
              />
              <YAxis 
                tickLine={false} 
                axisLine={false} 
                tickMargin={10} 
                className="text-xs font-medium"
              />
              <ChartTooltip content={<ChartTooltipContent hideLabel indicator="line" />} />
              <Bar 
                dataKey="count" 
                radius={[4, 4, 0, 0]} 
                fill="var(--primary)" 
                barSize={40}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <HugeiconsIcon icon={RankingFreeIcons} size={18} className="text-primary" />
              Most Frequent Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.topCategory}</div>
            <p className="text-xs text-muted-foreground mt-1">
              You shop here most often ({stats.categoryData[0]?.count || 0} times).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <HugeiconsIcon icon={ArrowUp01FreeIcons} size={18} className="text-destructive" />
              Highest Spending Area
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.highestSpendingCategory}</div>
            <p className="text-xs text-muted-foreground mt-1">
              This category consumes most of your budget.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <HugeiconsIcon icon={Wallet01FreeIcons} size={18} className="text-primary" />
              Avg Monthly Spending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₹{(stats.avgMonthly).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Calculated average monthly expenditure.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default InsightsSection;
